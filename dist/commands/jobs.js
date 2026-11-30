/**
 * Job commands that work on an existing render job:
 *   zer0one status <jobId>
 *   zer0one download <jobId> [--out <dir>]
 *   zer0one cancel <jobId>
 */
import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import { join, basename } from "node:path";
import { pipeline } from "node:stream/promises";
import { request } from "undici";
import { api } from "../api.js";
export async function fetchJob(jobId) {
    const list = await api("/api/render/jobs");
    const job = list.jobs.find((j) => j.id === jobId);
    if (!job)
        throw new Error(`job ${jobId} not found`);
    return job;
}
const usd = (c) => `$${((c ?? 0) / 100).toFixed(2)}`;
export async function statusCommand(jobId) {
    const j = await fetchJob(jobId);
    const total = j.frameEnd - j.frameStart + 1;
    console.log(`job:       ${j.id}`);
    console.log(`state:     ${j.state}${j.failedReason ? ` (${j.failedReason})` : ""}`);
    console.log(`frames:    ${j.framesDone ?? 0}/${total} (${j.frameStart}-${j.frameEnd})`);
    console.log(`gpu:       ${j.gpuTier}`);
    console.log(`estimate:  ${usd(j.estimatedCostCents)}`);
    if (j.chargedCents)
        console.log(`charged:   ${usd(j.chargedCents)}`);
}
export async function downloadOutputs(jobId, outDir) {
    const res = await api(`/api/render/jobs/${jobId}/output`);
    if (!res.files.length) {
        console.log("No output files yet.");
        return 0;
    }
    await mkdir(outDir, { recursive: true });
    let n = 0;
    for (const f of res.files) {
        const target = join(outDir, basename(f.name));
        const r = await request(f.url, { method: "GET" });
        if (r.statusCode >= 300) {
            await r.body.dump();
            throw new Error(`download ${f.name} failed: HTTP ${r.statusCode}`);
        }
        await pipeline(r.body, createWriteStream(target));
        n += 1;
        process.stdout.write(`  ✓ ${f.name} (${(f.size / 1024 / 1024).toFixed(2)} MB)\n`);
    }
    console.log(`✓ ${n} file(s) saved to ${outDir}`);
    return n;
}
export async function downloadCommand(jobId, opts) {
    await downloadOutputs(jobId, opts.out ?? `./${jobId}`);
}
export async function cancelCommand(jobId) {
    await api(`/api/render/jobs/${jobId}/cancel`, { method: "POST", body: {} });
    console.log(`✓ cancel requested for ${jobId}`);
}
//# sourceMappingURL=jobs.js.map