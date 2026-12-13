export class Cache {
    #cache = new Map<string, CacheEntry<unknown>>()
    #interval: number;
    #reapIntervalID: NodeJS.Timeout | undefined = undefined;
    

    constructor(interval: number) {
        this.#interval = interval;
        this.#reapIntervalID = setInterval(() => this.#reap(), this.#interval);
    }

    add<T>(key: string, val: T) {
        this.#cache.set(key,{ createdAt: Date.now(), val })
    }

    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val as T | undefined
    }

    #reap() {
        const now = Date.now();
        for (const [key, entry] of this.#cache.entries()) {
            if (now - entry.createdAt > this.#interval) { // 5 seconds
                this.#cache.delete(key);
            }
        }
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalID);
        this.#reapIntervalID = undefined;
    }   


}

export type CacheEntry<T> = {
    createdAt: number,
    val: T,
}