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
export declare function workstationOpenCommand(opts: {
    tier: string;
}): Promise<void>;
export declare function workstationTermCommand(): Promise<void>;
