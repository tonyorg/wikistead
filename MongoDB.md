# MongoDB

MongoDB holds users, groups, workspaces, spaces, the page tree, permissions, comments, drafts, templates, API tokens, the audit log and settings. **Wikistead will not start without `MONGODB_URI`.**

| Variable | Default |
| --- | --- |
| `MONGODB_URI` | — (required) |
| `MONGODB_DB` | `wikistead` |

## Supported

- MongoDB 6 or later, ideally a **replica set** (3 members in production)
- **Azure Cosmos DB for MongoDB** (vCore recommended)
- **MongoDB Atlas**

Every read and write goes straight to the database; nothing is cached in memory at start. Any number of Wikistead instances can share one database.

## Connection examples

```bash
# self-hosted replica set
MONGODB_URI="mongodb://wiki:PASSWORD@mongo-0,mongo-1,mongo-2/?replicaSet=rs0&authSource=admin"

# MongoDB Atlas
MONGODB_URI="mongodb+srv://wiki:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority"

# Azure Cosmos DB for MongoDB (vCore)
MONGODB_URI="mongodb+srv://wiki:PASSWORD@mycluster.mongocluster.cosmos.azure.com/?tls=true&authMechanism=SCRAM-SHA-256&retrywrites=false"
```

Keep the URI in a secret (Kubernetes `Secret`, Azure Key Vault, AWS Secrets Manager).

## Collections worth knowing

| Collection | Holds |
| --- | --- |
| `users`, `groups`, `workspaces`, `spaces` | Directory and structure |
| `pages` | Page tree and metadata (body text lives in storage) |
| `collab` | Shared live drafts (Yjs state), one row per page being edited |
| `settings` | Settings saved in the admin screens |
| `audit` | Audit log |

## Upgrading from the JSON metadata file

On first start against an **empty** database, an old `_meta/meta.json` in storage (or `DATA_DIR/meta.json`) is imported once, then no longer read. A database that already has users or pages is never overwritten.

## Backups

Back up MongoDB **and** storage together. Page bodies and history are in storage; metadata can also be rebuilt from storage with **Settings → Storage → Rebuild** (comments, tokens and settings live only in MongoDB). See [[Updating and backups]].
