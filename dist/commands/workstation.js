/**
 * `zer0one workstation <open|term>`
 *
 * `open` — start the caller's Cloud Workstation, or report that one is
 *          already running. The workstation itself is opened from the
 *          dashboard, which holds the session token it needs.
 * `term` — the API does not accept API keys for stopping a workstation
 *          yet, so this command only points to the dashboard. It never
 *          calls the spawn endpoint (that would start a billable
 *          workstation as a side effect).
 */
import { api, ApiError } from "../api.js";
import { requireConfig } from "../config.js";
async function dashboardUrl() {
    const cfg = await requireConfig();
    return `${cfg.baseUrl.replace(/\/$/, "")}/en/workstation`;
}
export async function workstationOpenCommand(opts) {
    const url = await dashboardUrl();
    try {
        const spawn = await api("/api/workstation/spawn", {
            method: "POST",
            body: { gpuTier: opts.tier },
        });
        console.log(`✓ workstation starting: ${spawn.id ?? "(id pending)"}`);
        console.log(`  Open it from the dashboard when it is ready: ${url}`);
    }
    catch (e) {
        if (e instanceof ApiError && e.status === 409 && e.code.includes("workstation_already_active")) {
            console.log("ℹ a workstation is already running.");
            console.log(`  Open it from the dashboard: ${url}`);
            return;
        }
        throw e;
    }
}
export async function workstationTermCommand() {
    const url = await dashboardUrl();
    console.log("Stopping a workstation from the CLI is not supported yet.");
    console.log(`Stop or hibernate it in the dashboard: ${url}`);
}
//# sourceMappingURL=workstation.js.map