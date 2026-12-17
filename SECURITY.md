# Security policy

## Supported versions

Security fixes are made on `main` and released in the latest minor version. Older versions are not patched.

## Reporting a vulnerability

Please **do not open a public issue** for security problems. Instead use GitHub's
[private vulnerability reporting](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
on this repository ("Security" tab → "Report a vulnerability").

Include what you found, how to reproduce it, the affected version or commit, and its impact. We aim to
acknowledge reports within 3 working days and to agree a fix and disclosure date with you. We are happy
to credit you in the advisory.

In scope: authentication and sessions, page and space permissions (including inherited restrictions),
private notes, API tokens and the MCP endpoint, importers, file uploads and attachment serving, stored
XSS through page content or macros, and server-side request forgery (RSS, Jira, embeds).

## Hardening a deployment

- Set **`JWT_SECRET`** to a long random value (required when running more than one replica). If it is unset,
  Wikistead generates one into `DATA_DIR/.jwt-secret`.
- Change **`ADMIN_PASSWORD`** before first start, set **`SEED_DEMO=false`** and keep `ALLOW_SIGNUP=false`
  unless you want open registration.
- Serve Wikistead over HTTPS behind a reverse proxy or gateway, and set **`PUBLIC_URL`** so single sign-on
  redirect URIs and secure cookies use it.
- Use **single sign-on** (Settings → Authentication & SSO, or the `SSO_*` variables) with Microsoft Entra ID or
  Okta, then set password sign-in to **administrators only** so a local admin remains as a break-glass account.
  Restrict sign-in to your e-mail domains and map an identity-provider group to the administrator role.
- Give people the least access they need: new accounts get **View** only; add **Write**, **Edit** or **Delete**
  through groups (including Entra ID / Okta groups) rather than per person, and keep private spaces private.
- Prefer Entra ID / managed identity for Azure Storage over account keys; grant only
  *Storage Blob Data Contributor* on the container.
- On S3, prefer an IAM role (IRSA, EKS Pod Identity, ECS task role, instance profile) over access keys, limited to
  `s3:ListBucket` on the bucket and `s3:GetObject` / `PutObject` / `DeleteObject` on its objects (see
  `deploy/eks-s3.yaml`); block public access and turn on default encryption for the bucket.
- With `STORAGE_BACKEND=fs`, give the storage folder to the service account only (for example `chmod 700`) and
  keep it off any web server's document root; it holds every page, revision and attachment.
- Give API tokens the smallest scope (read) and an expiry; keep `MCP_ALLOW_DELETE` off.
- Keep `RSS_ALLOWED_HOSTS` and the Jira URL limited to hosts you trust.
- Back up the storage (container, bucket or folder) and MongoDB.

## Built-in protections

| Area | What Wikistead does |
| --- | --- |
| Sign-in | OpenID Connect authorization code flow with PKCE (S256), state and nonce in a signed, HttpOnly, SameSite cookie; ID tokens checked against the provider's JWKS (key rotation handled), issuer, audience, expiry and nonce; Entra ID tenant pinned; e-mail domain allow-list; the session token is handed to the browser in the URL fragment so it never reaches logs |
| Passwords | bcrypt hashes; at least 8 characters; 10 failed attempts per account (30 per address) lock sign-in for 15 minutes; failures are audited; password sign-in can be limited to administrators or turned off |
| Sessions | JWTs carry a session version: changing a password, disabling an account, removing a permission or group, or *Sign out everywhere* ends every existing session at once |
| Authorization | Capabilities (view, write, edit, delete, space admin) checked on every API call, including agent (MCP) calls; inherited page view restrictions; non-administrators get a user directory without roles, permissions or identities |
| Browser | Content-Security-Policy (`frame-ancestors 'self'`, `object-src 'none'`, `base-uri 'self'`), `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, HSTS on HTTPS, `no-store` on API responses, no cross-origin API access unless `CORS_ORIGINS` allows it; uploaded HTML / SVG / XML files are served with a sandboxing CSP |
| Audit | Sign-ins (password and SSO), failed sign-ins, user, group, permission and authentication-setting changes are recorded in Activity |

Client secrets entered in Settings → Authentication are stored in the metadata store and never returned to the
browser. To keep them out of the database, set them with the `SSO_*_CLIENT_SECRET` environment variables (for
example from Azure Key Vault) instead.

