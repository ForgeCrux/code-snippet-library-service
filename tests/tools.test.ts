import { describe, it, expect } from "vitest";
import { searchsnippetsHandler } from "../src/tools/searchsnippets";
import { createsnippetHandler } from "../src/tools/createsnippet";
import { getsnippetbyidHandler } from "../src/tools/getsnippetbyid";
import { updatesnippetHandler } from "../src/tools/updatesnippet";
import { deletesnippetHandler } from "../src/tools/deletesnippet";

describe("searchSnippets", () => {
  it("returns a content array", async () => {
    const result = await searchsnippetsHandler({} as any);
    expect(result).toBeTruthy();
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);
  });
});

describe("createSnippet", () => {
  it("returns a content array", async () => {
    const result = await createsnippetHandler({} as any);
    expect(result).toBeTruthy();
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);
  });
});

describe("getSnippetById", () => {
  it("returns a content array", async () => {
    const result = await getsnippetbyidHandler({} as any);
    expect(result).toBeTruthy();
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);
  });
});

describe("updateSnippet", () => {
  it("returns a content array", async () => {
    const result = await updatesnippetHandler({} as any);
    expect(result).toBeTruthy();
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);
  });
});

describe("deleteSnippet", () => {
  it("returns a content array", async () => {
    const result = await deletesnippetHandler({} as any);
    expect(result).toBeTruthy();
    expect(result.content).toBeDefined();
    expect(Array.isArray(result.content)).toBe(true);
  });
});

