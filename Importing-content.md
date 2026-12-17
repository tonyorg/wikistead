# Importing content

**Settings → Import** (administrators only). Imports run as background jobs with a live log; you can leave the page and come back.

## Confluence Cloud and Data Center

| | |
| --- | --- |
| Sign-in | Cloud: e-mail + API token. Data Center: personal access token. Public spaces: none |
| Imported | Page tree, blog posts, **full version history**, page and inline comments, attachments, labels, page emoji, authors, **restrictions** |
| Macros | 120+ mapped to native blocks: NaviTabs, Refined and UI Toolkit tabs, Deck, steps, buttons, panels, layouts, draw.io, Gliffy, Lucidchart, Miro, Figma, Jira, children, content by label, excerpts, page properties… Anything else is kept with its original source |

Steps:

1. **Settings → Import → Confluence.**
2. Enter the base URL (`https://your-site.atlassian.net/wiki` or your Data Center URL) and credentials.
3. Pick spaces, choose the target workspace, and whether to bring version history.
4. **Start import** and watch the log.

Tips for large spaces:

- Rate limits (HTTP 429) are retried automatically after `Retry-After`.
- Import big spaces one at a time, outside busy hours, and give the pod 3–4 GB of memory.
- **Stop** keeps everything imported so far. Re-running an import updates pages instead of duplicating them.
- Deleting a job record never deletes the imported pages.

## SharePoint Online

Create an Entra ID app with application permissions `Sites.Read.All` and `Files.Read.All` (admin consent), and a client secret.

Imported: modern site pages (text, images, embeds), document libraries as a page tree (folders become parent pages; `.docx` converted with images; `.md`, `.txt`, `.html` converted; other files attached, PDFs embedded), and optionally unique item permissions as view restrictions.

## ZIP upload

| Content | Handling |
| --- | --- |
| GitBook repository | Page order from `SUMMARY.md` |
| Markdown folders | `README.md` / `index.md` becomes the folder page |
| Word (`.docx`), HTML | Converted to pages |
| Images and links | Relative images become attachments; links between files are rewritten |

## Exporting

A page exports as Markdown or HTML; a whole space exports as a GitBook-compatible ZIP from the space menu.
