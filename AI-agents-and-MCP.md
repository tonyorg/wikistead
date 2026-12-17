# AI agents and MCP

Wikistead has a built-in **Model Context Protocol** server so AI agents (Claude, Copilot, Cursor, custom agents) can find, read and maintain content **as a real user**.

## Connect an agent

1. **Settings → API tokens & agents → New token.** Choose read or write scope and an expiry. Tokens start with `dvt_`.
2. Add the server to your MCP client.

**Remote (Streamable HTTP)**

```json
{
  "mcpServers": {
    "wikistead": {
      "url": "https://wiki.example.com/mcp",
      "headers": { "Authorization": "Bearer dvt_..." }
    }
  }
}
```

**Local (stdio bridge)** for clients that start a process:

```json
{
  "mcpServers": {
    "wikistead": {
      "command": "node",
      "args": ["/opt/wikistead/server/bin/wikistead-mcp.mjs"],
      "env": { "WIKISTEAD_URL": "https://wiki.example.com", "WIKISTEAD_TOKEN": "dvt_..." }
    }
  }
}
```

## Tools (21)

| Group | Tools |
| --- | --- |
| Find | `retrieve_passages`, `search_pages`, `list_pages` |
| Read | `get_page`, `get_page_tree`, history and diff |
| Write | `create_page`, `update_page` (section-level), `edit_page_text` (exact find/replace), properties, move, comment, restore, archive |
| Maintain | `check_space_health` (stale, outdated, broken links, missing attachments, duplicates), `verify_page` |
| Context | `get_authoring_guide`, users, labels, spaces |

Plus 3 resources and 3 prompts.

## Safety

- Agents act as the token's owner: page restrictions, edit conflicts, validation and the audit log (channel `mcp`) all apply.
- Read tokens only see read tools. `MCP_ALLOW_WRITE=false` makes every token read-only.
- `delete_page` is off unless `MCP_ALLOW_DELETE=true`; archive is always available.

## Retrieval (RAG)

- Keyword (BM25) passage search works out of the box.
- Add embeddings for **hybrid** semantic + keyword search: Azure OpenAI (key or managed identity), any OpenAI-compatible endpoint, or Ollama. See [[Configuration]].
- Results are trimmed to what the user may see and cite page, heading and status.
- Only changed passages are re-embedded.
- **Settings → AI & retrieval** tests the connection, shows index status, rebuilds the index and has a retrieval playground.

## Example prompts

- "Find our VPN setup guide and summarise the steps."
- "Check the ENG space for outdated pages and list them with owners."
- "Update the On-call page: replace the escalation phone number with +1 555 0100."
