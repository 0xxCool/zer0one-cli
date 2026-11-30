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
export declare function workstationOpenCommand(opts: {
    tier: string;
}): Promise<void>;
export declare function workstationStatusCommand(): Promise<void>;
export declare function workstationTermCommand(): Promise<void>;
