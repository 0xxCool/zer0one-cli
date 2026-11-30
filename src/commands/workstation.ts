/**
 * `zer0one workstation <open|term>`
 *
 * `open` — start the caller's Cloud Workstation, or report that one is
 *          already running. The workstation itself is opened from the
 *          dashboard, which holds the session token it needs.
 * `status` — list your workstations (GET /api/workstation).
 * `term`   — terminate them (DELETE /api/workstation/<id>). Never calls
 *            /spawn, which would start a billable workstation.
 */

import { api, ApiError } from "../api.js";
import { requireConfig } from "../config.js";

async function dashboardUrl(): Promise<string> {
  const cfg = await requireConfig();
  return `${cfg.baseUrl.replace(/\/$/, "")}/en/workstation`;
}

export async function workstationOpenCommand(opts: { tier: string }) {
  const url = await dashboardUrl();
  try {
    const spawn = await api<{ ok: boolean; id?: string }>("/api/workstation/spawn", {
      method: "POST",
      body: { gpuTier: opts.tier },
    });
    console.log(`✓ workstation starting: ${spawn.id ?? "(id pending)"}`);
    console.log(`  Open it from the dashboard when it is ready: ${url}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 409 && e.code.includes("workstation_already_active")) {
      console.log("ℹ a workstation is already running.");
      console.log(`  Open it from the dashboard: ${url}`);
      return;
    }
    throw e;
  }
}

type WsRow = { id: string; state: string; gpuTier: string; hourlyCents: number };

async function listWorkstations(): Promise<WsRow[]> {
  const res = await api<{ ok: boolean; workstations: WsRow[] }>("/api/workstation");
  return res.workstations ?? [];
}

export async function workstationStatusCommand() {
  const rows = await listWorkstations();
  if (!rows.length) {
    console.log("No workstation (start one with `zer0one workstation open`).");
    return;
  }
  for (const w of rows) {
    console.log(`${w.id}  ${w.state}  ${w.gpuTier}  $${(w.hourlyCents / 100).toFixed(2)}/h`);
  }
}

export async function workstationTermCommand() {
  const rows = await listWorkstations();
  if (!rows.length) {
    console.log("No active workstation to terminate.");
    return;
  }
  for (const w of rows) {
    await api(`/api/workstation/${w.id}`, { method: "DELETE" });
    console.log(`✓ terminating ${w.id} (was ${w.state})`);
  }
}
