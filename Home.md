# Wikistead

**The self-hosted replacement for Confluence and GitBook.** Spaces and page trees with inherited permissions, a modern block editor with real-time co-editing, lossless Confluence import, single sign-on, and a built-in MCP server for AI agents. Pages are stored as Markdown in your own Azure Blob Storage, Amazon S3 or file share; metadata lives in MongoDB.

- **Website:** https://tonyorg.github.io/Wikistead/
- **Download:** [github.com/tonyorg/Wikistead](https://github.com/tonyorg/Wikistead) · [.zip](https://github.com/tonyorg/Wikistead/archive/refs/heads/main.zip)
- **Support:** admin@tenyspace.com

## Why Wikistead

| | |
| --- | --- |
| **Leaving Confluence Data Center** | Import spaces with full version history, comments, attachments, restrictions and 120+ macros, then run on infrastructure you already own. |
| **Your content, your storage** | Every page is a Markdown file with YAML front matter in your container, bucket or folder. Back it up, grep it, move it between backends. |
| **Enterprise sign-in** | Microsoft Entra ID, Okta or any OpenID Connect provider, with group sync and View / Write / Edit / Delete permissions. |
| **AI-ready** | An MCP server with 21 tools and permission-aware retrieval (RAG), so agents read and maintain content as a real user. |
| **Cloud-native** | Stateless pods on Kubernetes (AKS, EKS, any cluster). No sticky sessions, no Redis. |

## Guide

**Getting started**
- [[Features]]
- [[Requirements]]
- [[Installation]] — Docker Compose, Docker, Node.js
- [[First steps]] — sign in, create a space, invite people

**Setup**
- [[Configuration]] — every environment variable
- [[Storage]] — Azure Blob, Amazon S3, file system
- [[MongoDB]] — the metadata database
- [[Kubernetes]] — AKS, EKS, ingress, sizing
- [[Single sign-on]] — Entra ID, Okta, OIDC
- [[Permissions]] — spaces, groups, inherited restrictions

**Using Wikistead**
- [[Editor]]
- [[Importing content]] — Confluence, SharePoint, GitBook, Markdown, Word
- [[AI agents and MCP]]

**Operations**
- [[Updating and backups]]
- [[Troubleshooting]]
- [[Support and licence]]
