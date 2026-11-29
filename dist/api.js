/**
 * Thin HTTP wrapper over the ZER0ONE Lab REST API.
 * Uses the config's apiKey as bearer.
 */
import { request } from "undici";
import { requireConfig } from "./config.js";
export class ApiError extends Error {
    status;
    code;
    constructor(message, status, code) {
        super(message);
        this.status = status;
        this.code = code;
    }
}
export async function api(path, opts = {}) {
    const cfg = await requireConfig();
    const url = `${cfg.baseUrl}${path}`;
    const method = opts.method ?? "GET";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), opts.timeoutMs ?? 60000);
    try {
        const res = await request(url, {
            method,
            headers: {
                Authorization: `Bearer ${cfg.apiKey}`,
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: opts.body ? JSON.stringify(opts.body) : undefined,
            signal: controller.signal,
        });
        const text = await res.body.text();
        if (res.statusCode >= 400) {
            let msg = `${method} ${path} failed with ${res.statusCode}`;
            let code = "";
            try {
                const parsed = JSON.parse(text);
                code = parsed.error ?? (parsed.errors ?? []).join(",");
                if (code)
                    msg += `: ${code}`;
            }
            catch {
                if (text)
                    msg += `: ${text.slice(0, 200)}`;
            }
            throw new ApiError(msg, res.statusCode, code);
        }
        if (!text)
            return {};
        return JSON.parse(text);
    }
    finally {
        clearTimeout(timer);
    }
}
/**
 * Unauthenticated call — used by `zer0one login` if we ever add a
 * challenge flow.  For now: just checks base URL reachable.
 */
export async function pingBase(baseUrl) {
    try {
        const res = await request(`${baseUrl}/api/vitals`, { method: "GET" });
        res.body.dump();
        return res.statusCode < 500;
    }
    catch {
        return false;
    }
}
//# sourceMappingURL=api.js.map