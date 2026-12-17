# Storage

Pages, attachments and versions live in one of three backends, chosen with `STORAGE_BACKEND`. **Settings → Storage** shows the one in use.

## Azure Blob Storage (`azure`, default)

Pick one way to authenticate:

| Method | Variables |
| --- | --- |
| **Managed identity / workload identity / `az login`** (recommended) | `AZURE_STORAGE_ACCOUNT` (or `AZURE_STORAGE_ACCOUNT_URL`) only. Grant the identity **Storage Blob Data Contributor** on the account or container. |
| Connection string | `AZURE_STORAGE_CONNECTION_STRING` (`UseDevelopmentStorage=true` for Azurite) |
| Account key | `AZURE_STORAGE_ACCOUNT` + `AZURE_STORAGE_KEY` |

`AZURE_STORAGE_CONTAINER` (default `wikistead`) is created on start if missing.

## Amazon S3 and S3-compatible (`s3`)

| Variable | Purpose |
| --- | --- |
| `S3_BUCKET` | Bucket name |
| `S3_REGION` | Region (or `AWS_REGION`) |
| `S3_PREFIX` | Optional key prefix, to share a bucket |
| `S3_ENDPOINT` | For MinIO, Cloudflare R2, Wasabi, Ceph RGW (turns on path-style) |
| `S3_CREATE_BUCKET` | Create the bucket on start if missing |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Leave empty to use the AWS default chain: IRSA, EKS Pod Identity, ECS task role, instance profile, `AWS_PROFILE` |

IAM permissions needed: `s3:ListBucket` on the bucket, and `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject` on `bucket/*`.

## Folder or mounted share (`fs`)

`STORAGE_PATH` (default `$DATA_DIR/storage`). Works with NFS, Azure Files, Amazon EFS or a Kubernetes volume. **With more than one instance, every instance must mount the same share.** Writes go to a temporary file and are renamed into place, so readers never see half a file.

## Layout

Every backend uses the same layout, so content can be copied between them:

```
spaces/<SPACE>/<pageId>.md                  current page (YAML front matter + Markdown)
spaces/<SPACE>/_space.md                    space settings and permissions
spaces/<SPACE>/attachments/<pageId>/<file>  attachments
versions/<SPACE>/<pageId>/<versionId>.md    one immutable revision per publish
_rag/<namespace>/<pageId>.json              cached embedding vectors
```

- Every publish writes a new revision: history, diff and restore come from these.
- Restrictions are mirrored into front matter, so permissions survive a rebuild.

## Rebuild

**Settings → Storage → Rebuild** rescans storage and rebuilds metadata and the search index. Use it after restoring a backup, copying content from another backend, or writing files into storage directly.

## Moving between backends

1. Stop Wikistead (or make it read-only).
2. Copy everything: `azcopy`, `aws s3 sync`, `rclone` or `cp -r`.
3. Change `STORAGE_BACKEND` and its variables, start Wikistead.
4. Run **Rebuild**.
