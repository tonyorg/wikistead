# Troubleshooting

| Problem | Fix |
| --- | --- |
| Server exits: `MONGODB_URI is not set` | Set `MONGODB_URI`. MongoDB is required in production |
| Can't connect to MongoDB / Cosmos DB | Check the URI, firewall or private endpoint, TLS options (`tls=true`), and that the user can create collections |
| Azure Blob `AuthorizationPermissionMismatch` | Give the identity **Storage Blob Data Contributor** on the account (role assignments can take a few minutes) |
| S3 `AccessDenied` | Policy needs `s3:ListBucket` on the bucket and `GetObject` / `PutObject` / `DeleteObject` on `bucket/*` |
| Everyone is signed out after a restart or on another pod | Set the same `JWT_SECRET` on every instance |
| SSO error `redirect_uri mismatch` | Set `PUBLIC_URL` and register exactly `<PUBLIC_URL>/api/auth/sso/<id>/callback` |
| SSO users have no access | Give their groups permissions in **Settings → Groups**, or raise `SSO_DEFAULT_PERMISSIONS` |
| Entra groups missing for some people | They're in more than 200 groups: add Graph `GroupMember.Read.All` with admin consent |
| Editor stays on **Reconnecting…** / co-editing doesn't connect | Allow WebSocket on `/collab` at the gateway; raise idle timeout to 60 s+ |
| Wrong client IP or `http` links behind a gateway | Set `TRUST_PROXY` to the number of proxies and `PUBLIC_URL` |
| Pages copied into storage don't appear | **Settings → Storage → Rebuild** |
| Diagram editor missing | Build the image with `DIAGRAMS=1` (default) or run `npm run diagrams:fetch` |
| Out of memory during a large Confluence import | Give the pod 3–4 GB, import one space at a time, outside busy hours |
| Import slow or stalls | Confluence rate limits: the log shows waiting lines every 30 s while retrying; leave it running |

## Logs and health

```bash
curl https://wiki.example.com/api/health      # {"ok":true,"meta":"mongodb"}
kubectl -n wikistead logs deploy/wikistead -f
docker logs -f wikistead
```

Import jobs log every request with the job ID. The **Activity** screen shows sign-ins, permission changes, exports and agent activity.

Still stuck? E-mail admin@tenyspace.com — see [[Support and licence]].
