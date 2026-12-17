# Installation

Get the release:

```bash
git clone https://github.com/tonyorg/Wikistead
cd Wikistead
```

Or download the [.zip](https://github.com/tonyorg/Wikistead/archive/refs/heads/main.zip) and unpack it.

## Option 1 — Docker Compose (try it in minutes)

Starts Wikistead, MongoDB and a local Azure Blob emulator (Azurite).

```bash
cp .env.example .env
# edit .env: set JWT_SECRET (16+ random characters) and ADMIN_PASSWORD
docker compose up --build
```

Open http://localhost:4000 and sign in as `admin@wikistead.local` with your `ADMIN_PASSWORD`.

Other storage backends layer on top of the base file:

```bash
docker compose -f docker-compose.yml -f docker-compose.s3.yml up --build   # MinIO (S3)
docker compose -f docker-compose.yml -f docker-compose.fs.yml up --build   # local folder
```

## Option 2 — Docker image

Build the image once and push it to your registry:

```bash
docker build -t <registry>/wikistead:1.0.0 .
docker push <registry>/wikistead:1.0.0
```

The diagram editor (draw.io, ~70 MB) is downloaded during the build. Leave it out with `--build-arg DIAGRAMS=0`.

Run it:

```bash
docker run -d --name wikistead -p 4000:4000 \
  -e MONGODB_URI="mongodb://mongo.example.com:27017" \
  -e STORAGE_BACKEND=azure \
  -e AZURE_STORAGE_CONNECTION_STRING="..." \
  -e JWT_SECRET="change-me-16-chars-min" \
  -e ADMIN_PASSWORD="change-me" \
  <registry>/wikistead:1.0.0
```

The container runs as the non-root `node` user and keeps local state in `/data`.

## Option 3 — Node.js

```bash
npm ci --omit=dev
npm run diagrams:fetch          # optional, needs git
export MONGODB_URI=mongodb://localhost:27017
export STORAGE_BACKEND=fs STORAGE_PATH=./content
export JWT_SECRET=change-me-16-chars-min ADMIN_PASSWORD=change-me
npm start                       # http://localhost:4000
```

Run it under a process manager (systemd, PM2) and put a reverse proxy with HTTPS in front. Allow WebSocket on `/collab`.

### systemd example

```ini
[Unit]
Description=Wikistead
After=network.target

[Service]
WorkingDirectory=/opt/wikistead
EnvironmentFile=/opt/wikistead/.env
ExecStart=/usr/bin/node server/app/wikistead.mjs
Restart=always
User=wikistead

[Install]
WantedBy=multi-user.target
```

## Check it is running

```bash
curl http://localhost:4000/api/health
# {"ok":true,"meta":"mongodb"}
```

Next: [[First steps]], then [[Configuration]] for production settings.
