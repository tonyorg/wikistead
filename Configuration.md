# Configuration

Wikistead is configured with environment variables, from the shell, a `.env` file next to `package.json`, Docker `-e`, or a Kubernetes `ConfigMap` / `Secret`. `.env.example` in the release lists every variable with comments. Settings changed in the admin screens (sign-in, AI, extensions) are stored in MongoDB and override the environment.

## Server

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4000` | HTTP port |
| `DATA_DIR` | `./data` (`/data` in Docker) | Local state: generated JWT secret, search cache |
| `JWT_SECRET` | generated | 16+ random characters signing sessions. **Set it, and use the same value on every instance.** |
| `JWT_TTL` | `12h` | Session lifetime |
| `ADMIN_EMAIL` | `admin@wikistead.local` | First administrator |
| `ADMIN_PASSWORD` | `admin` | **Change it.** Used only when the first admin is created |
| `ALLOW_SIGNUP` | `false` | Let people register themselves |
| `SEED_DEMO` | `true` | Demo space and users on first start |
| `PUBLIC_URL` | — | External address, e.g. `https://wiki.example.com`. Needed for SSO redirect URIs and MCP snippets |
| `TRUST_PROXY` | — | Number of proxy hops whose `X-Forwarded-*` headers to trust (F5 XC, App Gateway, ingress) |
| `CORS_ORIGINS` | none | Browser origins allowed to call the API |
| `CSP` | `on` | `on`, `strict` (no inline scripts) or `off` |

## Sign-in

| Variable | Purpose |
| --- | --- |
| `PASSWORD_LOGIN` | `all`, `admins` (break-glass) or `false` (SSO only) |
| `SSO_DEFAULT_PERMISSIONS` | Permissions for people created at first SSO sign-in: `view create edit delete` |
| `SSO_ENTRA_*`, `SSO_OKTA_*`, `SSO_OIDC_*` | Identity providers — see [[Single sign-on]] |

## Storage and metadata

| Variable | Purpose |
| --- | --- |
| `STORAGE_BACKEND` | `azure` (default), `s3` or `fs` — see [[Storage]] |
| `AZURE_STORAGE_*` | Azure Blob connection |
| `S3_*` | Amazon S3 / S3-compatible connection |
| `STORAGE_PATH` | Folder for `fs` |
| `MONGODB_URI`, `MONGODB_DB` | **Required.** Metadata database — see [[MongoDB]] |

## Real-time co-editing and publishing

| Variable | Default | Purpose |
| --- | --- | --- |
| `COLLAB` | `on` | `off` gives each editor a personal draft instead of one shared live draft |
| `COLLAB_SYNC_MS` | `2000` | How often an instance picks up edits stored by another instance |
| `COLLAB_DEBOUNCE_MS` | `1500` | How soon after a change the shared draft is stored |
| `PUBLISH_LOCK_TTL_MS` | `30000` | A page lock older than this (crashed instance) is taken over |
| `PUBLISH_LOCK_WAIT_MS` | `8000` | How long a publish waits while someone else publishes the same page |
| `SETTINGS_REFRESH_MS` | `15000` | How often instances pick up settings saved on another instance |

## AI agents and retrieval

| Variable | Default | Purpose |
| --- | --- | --- |
| `MCP_ENABLED` | `true` | MCP server at `/mcp` |
| `API_TOKENS_ENABLED` | `true` | Personal API tokens |
| `MCP_ALLOW_WRITE` | `true` | `false` makes every token read-only |
| `MCP_ALLOW_DELETE` | `false` | Expose `delete_page` to agents |
| `RAG_ENABLED` | `true` | Passage retrieval |
| `EMBEDDINGS_PROVIDER` | auto | `azure-openai`, `openai`, `ollama` or `none` |
| `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_EMBEDDINGS_DEPLOYMENT` | — | Azure OpenAI (no key = Entra ID / managed identity) |
| `EMBEDDINGS_ENDPOINT`, `EMBEDDINGS_API_KEY`, `EMBEDDINGS_MODEL`, `EMBEDDINGS_DIMENSIONS` | — | OpenAI-compatible or Ollama |
| `RAG_CHUNK_TOKENS`, `RAG_CHUNK_OVERLAP` | `450`, `60` | Passage size |
| `RAG_EXCLUDE_SPACES` | — | Space keys never indexed or sent to the embeddings provider |
| `AI_SETTINGS_LOCKED` | `false` | Make **Settings → AI & retrieval** read-only |

## Integrations

| Variable | Purpose |
| --- | --- |
| `JIRA_URL`, `JIRA_USER`, `JIRA_TOKEN` | Run JQL in Jira issue blocks live |
| `RSS_ALLOWED_HOSTS` | Hosts the RSS block may fetch |

## Production checklist

- [ ] `JWT_SECRET` set and shared by all instances
- [ ] `ADMIN_PASSWORD` changed, `SEED_DEMO=false`
- [ ] `PUBLIC_URL` and `TRUST_PROXY` set behind a gateway
- [ ] MongoDB is a replica set or managed service, with backups
- [ ] Storage uses managed identity / IAM roles rather than keys
- [ ] HTTPS in front, WebSocket allowed on `/collab`
- [ ] SSO configured and `PASSWORD_LOGIN=admins`
