import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("can add and get values", () => {
    const cache = new Cache(1000);

    cache.add("test-key", "hello");

    const value = cache.get<string>("test-key");

    expect(value).toBe("hello");

    cache.stopReapLoop();
  });
});
