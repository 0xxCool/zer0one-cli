/**
 * Job commands that work on an existing render job:
 *   zer0one status <jobId>
 *   zer0one download <jobId> [--out <dir>]
 *   zer0one cancel <jobId>
 */
export type JobRow = {
    id: string;
    state: string;
    gpuTier: string;
    frameStart: number;
    frameEnd: number;
    framesDone?: number;
    estimatedCostCents?: number | null;
    chargedCents?: number;
    createdAt?: string;
    failedReason?: string | null;
};
export declare function fetchJob(jobId: string): Promise<JobRow>;
export declare function statusCommand(jobId: string): Promise<void>;
export declare function downloadOutputs(jobId: string, outDir: string): Promise<number>;
export declare function downloadCommand(jobId: string, opts: {
    out?: string;
}): Promise<void>;
export declare function cancelCommand(jobId: string): Promise<void>;
