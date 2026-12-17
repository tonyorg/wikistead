# OpenWiki

The self-hosted replacement for Confluence and GitBook: a modern editor, real-time co-editing, lossless Confluence
import, single sign-on with inherited permissions, an MCP server for AI agents, and pages stored as Markdown in your
own Azure Blob Storage, Amazon S3 or file share.

- **Website:** https://tonyorg.github.io/OpenWiki/
- **This branch:** the compiled release — ready to run, no source code
- **Licence:** free to use, including at work ([LICENSE](LICENSE)); support plans are sold separately

## What you need

| | |
| --- | --- |
| Runtime | Node.js 22 or later, or Docker |
| Metadata | MongoDB 6+ (a replica set, Azure Cosmos DB for MongoDB or MongoDB Atlas) |
| Pages and files | Azure Blob Storage, Amazon S3 (or S3-compatible), or a folder / mounted share |
| Sign-in (optional) | Microsoft Entra ID, Okta or any OpenID Connect provider |

## Quick start with Docker Compose

```bash
git clone https://github.com/tonyorg/OpenWiki && cd OpenWiki
cp .env.example .env              # set JWT_SECRET and ADMIN_PASSWORD
docker compose up --build         # OpenWiki, MongoDB and a local Azure Blob emulator
```

Open http://localhost:4000 and sign in as `admin@openwiki.local` with the `ADMIN_PASSWORD` you set.
Other storage: add `-f docker-compose.s3.yml` (MinIO) or `-f docker-compose.fs.yml` (a local folder).

## Run with Node.js

```bash
npm ci --omit=dev
export MONGODB_URI=mongodb://localhost:27017
export STORAGE_BACKEND=fs STORAGE_PATH=./content    # or azure / s3, see .env.example
npm run diagrams:fetch                              # optional: the self-hosted diagram editor (~70 MB, needs git)
npm start                                           # http://localhost:4000
```

## Configuration

Everything is set with environment variables; [.env.example](.env.example) lists them all with comments. The ones
most deployments set:

| Variable | Purpose |
| --- | --- |
| `JWT_SECRET` | 16+ random characters signing sessions; the same value on every instance |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | the first administrator |
| `SEED_DEMO` | `false` to start without the demo space and users |
| `PUBLIC_URL` | the address people use, e.g. `https://wiki.example.com` (single sign-on, MCP snippets) |
| `MONGODB_URI`, `MONGODB_DB` | the metadata database (required) |
| `STORAGE_BACKEND` | `azure`, `s3` or `fs` |
| `AZURE_STORAGE_ACCOUNT`, `AZURE_STORAGE_CONTAINER` | Azure Blob with managed identity / workload identity (or `AZURE_STORAGE_CONNECTION_STRING`) |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` | Amazon S3 or an S3-compatible store; credentials from the AWS default chain |
| `STORAGE_PATH` | folder for `fs` storage |
| `SSO_*` | identity providers (or configure them in Settings → Authentication & SSO) |
| `EMBEDDINGS_PROVIDER`, `AZURE_OPENAI_ENDPOINT` | optional semantic search for AI agents |
| `COLLAB` | `off` to turn off real-time co-editing |

## Kubernetes

[deploy/](deploy/) has examples for AKS with Azure Blob and workload identity (`aks.yaml`), EKS with S3 and IRSA
(`eks-s3.yaml`) and a mounted volume (`k8s-fs-volume.yaml`). Build and push the image from this folder
(`docker build -t <registry>/openwiki:1.0.0 .`), then set the image in the example.

- Run two or more replicas; they share MongoDB and storage, with no sticky sessions or Redis.
- Live editing uses a WebSocket at `/collab`. Application Gateway passes it as is (keep the backend timeout at 60 s
  or more); on F5 Distributed Cloud turn on WebSocket for the route; on NGINX ingress raise `proxy-read-timeout`.
- Starting size for 500–1,000 people: 2 pods with 1–2 vCPU and 1.5–2 GB memory each.

## AI agents (MCP)

OpenWiki has a built-in Model Context Protocol server at `POST /mcp`. Create a personal API token in
**Settings → API tokens & agents** and add the server to your MCP client. For clients that start a local process,
use the stdio bridge:

```bash
OPENWIKI_URL=https://wiki.example.com OPENWIKI_TOKEN=dvt_... node server/bin/openwiki-mcp.mjs
```

## Moving from Confluence

**Settings → Import** connects to Confluence Cloud or Data Center and brings spaces across with pages, version
history, comments, attachments, labels, authors and restrictions. SharePoint Online and ZIPs of Markdown, GitBook
or Word documents are supported too. Large spaces can be imported in parts; re-running an import updates pages
instead of duplicating them.

## Updating

Replace the files with the new release (or pull the new image) and restart. Content stays in your storage and
settings stay in MongoDB.

## Support

Run OpenWiki yourself for free, or buy a support plan for help with installation, upgrades, Confluence migration
and production issues. Contact [admin@tenyspace.com](mailto:admin@tenyspace.com) or see the [website](https://tonyorg.github.io/OpenWiki/#support).

Security issues: see [SECURITY.md](SECURITY.md).

## Licence

OpenWiki is free to use for any purpose, including at work, under the [OpenWiki Free Use License](LICENSE). The
release is provided as compiled files; redistribution, resale, hosting it as a service for others and reverse
engineering are not allowed without permission. Third-party components keep their own licences — see
[NOTICE](NOTICE) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
