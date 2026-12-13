import { Cache } from "./pokecache.js";
import { describe, it, expect } from "vitest";

describe("Cache", () => {
  it("should store and retrieve values", () => {
    const cache = new Cache(5000);
    try {
      cache.add("key1", "value1");
      expect(cache.get("key1")).toBe("value1");
    } finally {
      cache.stopReapLoop();
    }
  });

  it("should return undefined for non-existent keys", () => {
    const cache = new Cache(5000);
    try {
      expect(cache.get("nonExistent")).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });

  it("should reap old entries", async () => {
    const cache = new Cache(100);
    try {
      cache.add("key1", "value1");
      expect(cache.get("key1")).toBe("value1");
      await expect.poll(() => cache.get("key1")).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });
});