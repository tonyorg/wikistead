# Permissions

## The permissions

| Permission | Allows |
| --- | --- |
| **View** | Read pages, comment, export |
| **Write** | Create pages |
| **Edit** | Change pages |
| **Delete** | Delete and archive pages |
| **Admin** (per space) | Space settings, permissions and restrictions |

Any permission implies View.

## Where they come from

- **Users and groups** carry permissions that apply in every space the person can see. A person's effective permissions are their own plus all of their groups'.
- **Space grants** add permissions per user, group or anyone. **Public** spaces are visible to everyone with View; **private** spaces only through a grant.
- The built-in **`page-editors`** group has Write, Edit and Delete wherever its members can view.
- SSO groups (Entra ID, Okta) map to Wikistead groups — see [[Single sign-on]].

## Page restrictions

- **View restrictions are inherited.** To see a page you must pass the restriction on the page **and every ancestor**. Children of a hidden page disappear from the tree, search, labels, recent lists, exports and AI retrieval, and direct links return 403.
- **Edit restrictions apply only to the page they are set on**, and cover editing and deleting it. People listed for edit can also view.
- The restrictions dialog shows the **inherited chain** (space → restricted parents → this page → pages below) with links.
- A non-admin can't lock themselves out of a page.

## Common setups

| Goal | How |
| --- | --- |
| Everyone reads, a team writes | Public space; give the team's group Write + Edit |
| Department-only space | Private space; space grant View to the department group |
| HR folder inside a public space | View restriction on the folder page — everything under it inherits |
| Lock a policy page | Edit restriction on that page for the policy owners |

Removing a permission or group from someone, disabling them or changing their password signs them out everywhere.
