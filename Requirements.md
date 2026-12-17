# Requirements

| Component | Requirement |
| --- | --- |
| Runtime | **Node.js 22+**, or Docker / Kubernetes |
| Metadata | **MongoDB 6+**: a replica set, Azure Cosmos DB for MongoDB (vCore or RU) or MongoDB Atlas |
| Pages and files | **Azure Blob Storage**, **Amazon S3** (or S3-compatible: MinIO, R2, Wasabi, Ceph), or a **folder / mounted share** |
| Sign-in (optional) | Microsoft Entra ID, Okta or any OpenID Connect provider |
| Network | HTTPS in front, with **WebSocket** allowed on `/collab` for live editing |
| Browser | Current Chrome, Edge, Firefox or Safari |
| Optional | `git` to download the diagram editor; an embeddings endpoint for semantic search |

## Sizing

| People | Wikistead | MongoDB |
| --- | --- | --- |
| Up to 100 | 1 pod (or VM), 1 vCPU, 1 GB | Single small instance or Atlas M10 |
| 500 – 1,000 | **2 pods**, 1–2 vCPU and 1.5–2 GB each | Replica set, 2 vCPU / 4 GB, or Cosmos DB / Atlas M20 |
| 1,000+ | 3+ pods behind the load balancer | Scale MongoDB first; Wikistead pods are stateless |

Large Confluence imports use more memory while they run: give the pod that runs them 3–4 GB, or run imports during quiet hours.
