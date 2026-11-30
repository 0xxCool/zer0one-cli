#!/usr/bin/env node
/**
 * zer0one-cli entry point.
 *
 * Commands:
 *   zer0one login [--api-key ...] [--base-url ...]
 *   zer0one whoami
 *   zer0one render <path> [--tier ...] [--frames N-M] ...
 *   zer0one workstation open [--tier ...]
 *   zer0one status <jobId> | download <jobId> | cancel <jobId>
 *   zer0one workstation status
 *   zer0one workstation term
 */
import { Command } from "commander";
import { ApiError } from "./api.js";
import { loginCommand } from "./commands/login.js";
import { whoamiCommand } from "./commands/whoami.js";
import { renderCommand } from "./commands/render.js";
import { workstationOpenCommand, workstationStatusCommand, workstationTermCommand, } from "./commands/workstation.js";
import { cancelCommand, downloadCommand, statusCommand } from "./commands/jobs.js";
const program = new Command();
program
    .name("zer0one")
    .description("ZER0ONE Lab — Cinema Render + Cloud Workstation from your terminal")
    .version("0.4.0");
program
    .command("login")
    .description("save an API key so the CLI can auth")
    .option("--api-key <key>", "paste key non-interactively")
    .option("--base-url <url>", "override server base URL")
    .action(loginCommand);
program
    .command("whoami")
    .description("check the current API key is valid")
    .action(whoamiCommand);
program
    .command("render <path>")
    .description("start a Cinema Render job from a local .blend")
    .option("--tier <tier>", "GPU tier: a4000 | 4090 | a6000 | h100", "a4000")
    .option("--frames <range>", "frame range N-M", "1-1")
    .option("--resolution <WxH>", "resolution, e.g. 1920x1080", "1920x1080")
    .option("--engine <engine>", "cycles | eevee", "cycles")
    .option("--samples <n>", "Cycles samples / EEVEE samples", "128")
    .option("--output-format <fmt>", "png | exr | jpg | mp4_h264", "png")
    .option("--eea-only", "render only in EEA data centres (Pro)", false)
    .option("--max-budget <usd>", "cost limit in USD sent with the job", "5")
    .option("--wait", "wait until the job finishes, then download the outputs", false)
    .option("--out <dir>", "download directory for --wait (default ./<jobId>)")
    .action((path, opts) => renderCommand({ path, ...opts }));
program
    .command("status <jobId>")
    .description("show state, frames and cost of a render job")
    .action(statusCommand);
program
    .command("download <jobId>")
    .description("download the output files of a render job")
    .option("--out <dir>", "target directory (default ./<jobId>)")
    .action(downloadCommand);
program
    .command("cancel <jobId>")
    .description("cancel a queued or running render job")
    .action(cancelCommand);
const ws = program.command("workstation").description("Cloud Workstation lifecycle");
ws.command("open")
    .description("start your workstation (or report the running one)")
    .option("--tier <tier>", "GPU tier for a fresh spawn", "a4000")
    .action(workstationOpenCommand);
ws.command("status")
    .description("list your workstations")
    .action(workstationStatusCommand);
ws.command("term")
    .description("terminate your running or hibernated workstation")
    .action(workstationTermCommand);
const FRIENDLY = {
    insufficient_credits: "Not enough credit on your account. Top up at https://app.zer0onelab.com/en/billing",
    estimate_exceeds_budget: "The cost estimate is above --max-budget. Raise --max-budget or reduce frames, resolution or samples.",
    unauthorized: "API key not accepted. Run `zer0one login` with a valid key.",
    not_cancellable_in_state: "This job can no longer be cancelled.",
    pro_required_for_eea_only: "--eea-only needs ZER0ONE Lab Pro.",
    pro_required_for_multi_gpu: "Multi-GPU rendering needs ZER0ONE Lab Pro.",
};
program.parseAsync(process.argv).catch((e) => {
    const code = e instanceof ApiError ? e.code : "";
    console.error(FRIENDLY[code] ?? e.message);
    process.exit(1);
});
//# sourceMappingURL=index.js.map