# Updating and backups

## Updating

Content stays in your storage and settings in MongoDB, so an update only replaces the program.

**Docker / Kubernetes**

```bash
git pull                                   # or download the new .zip
docker build -t <registry>/wikistead:<version> . && docker push <registry>/wikistead:<version>
kubectl -n wikistead set image deployment/wikistead wikistead=<registry>/wikistead:<version>
```

Pods roll one at a time; live drafts are saved before each pod stops.

**Docker Compose**

```bash
git pull && docker compose up -d --build
```

**Node.js**

```bash
git pull && npm ci --omit=dev && systemctl restart wikistead
```

Read the release notes before updating across a major version.

## Backups

Back up both, at the same time:

| What | Holds | How |
| --- | --- | --- |
| **Storage** | Page bodies, all versions, attachments | Azure Blob soft delete + versioning or `azcopy`; S3 versioning or `aws s3 sync`; snapshots of the share |
| **MongoDB** | Users, groups, permissions, comments, drafts, tokens, settings, audit | `mongodump`, Atlas / Cosmos DB backups |

```bash
mongodump --uri "$MONGODB_URI" --db wikistead --archive=wikistead-$(date +%F).gz --gzip
```

## Restoring

1. Restore storage and MongoDB from the same point in time.
2. Start Wikistead.
3. If you restored storage only, run **Settings → Storage → Rebuild** to rebuild the page tree and search index from storage.
