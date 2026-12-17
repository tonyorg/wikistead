# Kubernetes

Wikistead pods are **stateless**: content is in Blob / S3 / a shared volume, metadata and live drafts are in MongoDB. Scale out freely. No sticky sessions and no Redis.

## Examples in the release

| File | Platform |
| --- | --- |
| `deploy/aks.yaml` | AKS + Azure Blob with **workload identity** (no secrets for storage) |
| `deploy/eks-s3.yaml` | EKS + Amazon S3 with **IRSA** |
| `deploy/k8s-fs-volume.yaml` | Any cluster + a ReadWriteMany volume |

Each runs 2 replicas with a readiness probe on `/api/health`, a 5 s `preStop` pause and a 30 s grace period (open live drafts are saved before the pod stops).

## AKS walkthrough

```bash
# 1. image
docker build -t myacr.azurecr.io/wikistead:1.0.0 . && docker push myacr.azurecr.io/wikistead:1.0.0

# 2. cluster with workload identity
az aks update -g RG -n AKS --enable-oidc-issuer --enable-workload-identity

# 3. identity with access to the storage account
az identity create -g RG -n wikistead-id
az role assignment create --role "Storage Blob Data Contributor" \
  --assignee <identity-principal-id> --scope <storage-account-resource-id>
az identity federated-credential create -g RG --identity-name wikistead-id -n wikistead \
  --issuer "$(az aks show -g RG -n AKS --query oidcIssuerProfile.issuerUrl -o tsv)" \
  --subject system:serviceaccount:wikistead:wikistead

# 4. secrets
kubectl create namespace wikistead
kubectl -n wikistead create secret generic wikistead \
  --from-literal=jwt="$(openssl rand -hex 32)" \
  --from-literal=mongo="mongodb+srv://..."

# 5. deploy (edit image, <MANAGED_IDENTITY_CLIENT_ID>, <STORAGE_ACCOUNT>, <DOCS_HOST> first)
kubectl -n wikistead apply -f deploy/aks.yaml
```

Then expose the `wikistead` Service through your ingress or Application Gateway.

## Ingress and gateways

Live co-editing uses a **WebSocket at `/collab`** on the same host and port.

| In front of Wikistead | Setting |
| --- | --- |
| Azure Application Gateway | WebSocket works by default; keep the backend request timeout at **60 s or more** |
| F5 Distributed Cloud | Enable **WebSocket** on the HTTP load balancer route |
| NGINX ingress | `nginx.ingress.kubernetes.io/proxy-read-timeout: "3600"` and `proxy-send-timeout: "3600"` |
| Any proxy | Pass `X-Forwarded-*` and set `TRUST_PROXY` to the number of hops; set `PUBLIC_URL` |

The editor sends a message at least every 10 s, so idle timeouts above that are fine.

## Sizing

| People | Pods | Per pod |
| --- | --- | --- |
| Up to 100 | 1–2 | 0.5–1 vCPU, 1 GB |
| 500 – 1,000 | 2 | 1–2 vCPU, 1.5–2 GB |
| 1,000+ | 3+ (HPA on CPU) | 2 vCPU, 2 GB |

Give pods 3–4 GB while running large Confluence imports.

## Probes and shutdown

```yaml
readinessProbe: { httpGet: { path: /api/health, port: 4000 } }
lifecycle: { preStop: { exec: { command: ["sh", "-c", "sleep 5"] } } }
terminationGracePeriodSeconds: 30
```
