interface Entry<T> {
    savedAt: number;
    data: T;
}

/**
 * @param key the key in session storage
 * @param maxAgeMs maximum age in milliseconds
 * @returns the data and if it's fresh
 */
export function readCache<T>(
    key: string,
    maxAgeMs: number,
): { data: T; fresh: boolean } | null {
    try {
        const raw = sessionStorage.getItem(key);
        if (!raw) return null;

        const entry = JSON.parse(raw) as Entry<T>;
        if (typeof entry.savedAt !== "number" || entry.data === undefined)
            return null;

        return {
            data: entry.data,
            fresh: Date.now() - entry.savedAt < maxAgeMs,
        };
    } catch {
        // storage is blocked or the JSON is corrupted
        return null;
    }
}

/**
 *
 * @param key key used as key data pair in session storage
 * @param data data written into session storage
 */
export function writeCache<T>(key: string, data: T): void {
    try {
        sessionStorage.setItem(
            key,
            JSON.stringify({ savedAt: Date.now(), data } satisfies Entry<T>),
        );
    } catch {
        // storage is full or blocked, caching is only an optimisation thing
    }
}
