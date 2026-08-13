import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { searchsnippetsHandler } from "./tools/searchsnippets.js";
import { createsnippetHandler } from "./tools/createsnippet.js";
import { getsnippetbyidHandler } from "./tools/getsnippetbyid.js";
import { updatesnippetHandler } from "./tools/updatesnippet.js";
import { deletesnippetHandler } from "./tools/deletesnippet.js";

/**
 * Build a fresh MCP server instance.
 *
 * We export a FACTORY rather than a singleton so the HTTP
 * transport can hand each new session its own `McpServer`.
 * The MCP SDK rejects a second `initialize` on the same
 * Server instance, so a per-session factory is mandatory
 * for the streamable-http transport.
 */
export function createServer(): McpServer {
  const server = new McpServer({
    name: "Code Snippet Library Service",
    version: "0.1.0",
  });

  // ---------- Tools ----------
  server.registerTool("searchSnippets", {
    description: "Full‑text search by title, description, or code content.\nSupports filtering by programming language and tags.\nUsed by MCP tool `search_snippets`.\n",
    inputSchema: { q: z.string().optional(), language: z.string().optional(), tags: z.string().optional(), limit: z.number().optional(), offset: z.number().optional() },
  }, searchsnippetsHandler);

  server.registerTool("createSnippet", {
    description: "Stores a new code snippet. Generates a unique ID server‑side.\nUsed by MCP tool `create_snippet`.\n",
    inputSchema: { body: z.string() },
  }, createsnippetHandler);

  server.registerTool("getSnippetById", {
    description: "Retrieves the full snippet including source code and metadata.\nMaps to MCP Resource `snippet://{snippetId}`.\n",
    inputSchema: { snippetId: z.string() },
  }, getsnippetbyidHandler);

  server.registerTool("updateSnippet", {
    description: "Replaces all mutable fields of a snippet.\nUsed by MCP tool `update_snippet`.\n",
    inputSchema: { snippetId: z.string(), body: z.string() },
  }, updatesnippetHandler);

  server.registerTool("deleteSnippet", {
    description: "Permanently deletes a snippet. This action cannot be undone.\nUsed by MCP tool `delete_snippet`.\n",
    inputSchema: { snippetId: z.string() },
  }, deletesnippetHandler);

  // ---------- Resources ----------
  server.registerResource("Snippet", "", {
    description: "",
    mimeType: "application/json",
  }, async (uri) => ({
    contents: [{ uri: uri.href, text: "TODO: return resource contents" }]
  }));

  server.registerResource("CreateSnippetRequest", "", {
    description: "",
    mimeType: "application/json",
  }, async (uri) => ({
    contents: [{ uri: uri.href, text: "TODO: return resource contents" }]
  }));

  server.registerResource("UpdateSnippetRequest", "", {
    description: "",
    mimeType: "application/json",
  }, async (uri) => ({
    contents: [{ uri: uri.href, text: "TODO: return resource contents" }]
  }));

  server.registerResource("SnippetList", "", {
    description: "",
    mimeType: "application/json",
  }, async (uri) => ({
    contents: [{ uri: uri.href, text: "TODO: return resource contents" }]
  }));

  server.registerResource("ErrorResponse", "", {
    description: "",
    mimeType: "application/json",
  }, async (uri) => ({
    contents: [{ uri: uri.href, text: "TODO: return resource contents" }]
  }));

  // ---------- Prompts ----------
  server.registerPrompt("Code Snippet Library Service - Overview", {
    description: "An MCP‑ready API for storing, searching, and retrieving code snippets.\nMaps perfectly to MCP Tools (create_snippet, search_snippets, get_snippet),\nResources (snippet://{id}), and Prompts (generate_code_from_snippet).\n",
    argsSchema: {},
  }, async (args) => ({
    messages: [{ role: "user" as const, content: { type: "text" as const, text: `` } }]
  }));

  server.registerPrompt("Snippets API", {
    description: "Code snippet CRUD and search operations.",
    argsSchema: {},
  }, async (args) => ({
    messages: [{ role: "user" as const, content: { type: "text" as const, text: `` } }]
  }));

  return server;
}
