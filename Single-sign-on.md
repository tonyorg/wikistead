# Single sign-on

Add identity providers in **Settings → Authentication & SSO**, or with `SSO_*` environment variables. Each provider shows its redirect URI, a **Test connection** button and setup steps.

Redirect URI: `<PUBLIC_URL>/api/auth/sso/<id>/callback` — set `PUBLIC_URL` first.

## Microsoft Entra ID

1. **Entra admin center → App registrations → New registration.**
2. Platform **Web**, redirect URI `https://wiki.example.com/api/auth/sso/entra/callback`.
3. **Certificates & secrets → New client secret.**
4. **Token configuration → Add groups claim** (security groups).
5. More than 200 groups per user: add the Microsoft Graph permission `GroupMember.Read.All` and grant consent.

```bash
SSO_ENTRA_TENANT_ID=<tenant id>
SSO_ENTRA_CLIENT_ID=<application id>
SSO_ENTRA_CLIENT_SECRET=<secret>
SSO_ENTRA_ALLOWED_DOMAINS=contoso.com
SSO_ENTRA_ADMIN_GROUPS=<group object id>      # members become Wikistead administrators
# SSO_ENTRA_AUTHORITY=https://login.microsoftonline.us   # sovereign clouds
```

## Okta

1. **Applications → Create App Integration → OIDC → Web Application.**
2. Sign-in redirect URI `https://wiki.example.com/api/auth/sso/okta/callback`.
3. Add a **groups** claim to the ID token (filter, e.g. `Matches regex .*`).

```bash
SSO_OKTA_ISSUER=https://your-org.okta.com/oauth2/default
SSO_OKTA_CLIENT_ID=
SSO_OKTA_CLIENT_SECRET=
SSO_OKTA_ADMIN_GROUPS=Wiki Admins
```

## Any OpenID Connect provider

```bash
SSO_OIDC_ISSUER=https://idp.example.com
SSO_OIDC_CLIENT_ID=
SSO_OIDC_CLIENT_SECRET=
SSO_OIDC_GROUPS_CLAIM=groups
```

## How accounts and groups work

- Sign-in uses OpenID Connect with PKCE; ID tokens are verified against the provider's signing keys.
- People are created at first sign-in with `SSO_DEFAULT_PERMISSIONS` (default View), or must be added by an administrator first if you turn that off.
- Accounts are matched by the provider's subject (Entra object ID), then by e-mail.
- **Groups** are synced at every sign-in. Unknown groups appear on the Groups page with no permissions: give them View / Write / Edit / Delete there, or link an Entra / Okta group to an Wikistead group in advance.
- **Administrator groups** grant and remove the Wikistead administrator role.

## Password sign-in

`PASSWORD_LOGIN=all` (everyone), `admins` (break-glass administrators only — recommended once SSO works) or `false` (SSO only).
