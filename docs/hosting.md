# How nrcook.com is hosted

A high-level reference for how the site gets from this repo to a visitor's browser. It deliberately leaves out addresses, hostnames and other network details.

```mermaid
flowchart LR
    subgraph publish["Publish path"]
        direction LR
        dev["Edit Markdown<br/>and templates"] -->|"PR merged<br/>to main"| gh["GitHub repo<br/>(main)"]
        gh --> ci["GitHub Actions<br/>downloads pinned Hugo,<br/>verifies checksum"]
        ci --> hugo["Hugo<br/>hugo --minify --gc<br/>Markdown to static HTML"]
        hugo -->|"force-push public/"| pub["publish branch"]
    end

    subgraph origin["Homelab VM (static files only)"]
        direction LR
        timer["site-pull timer<br/>every 15 min"] -->|"sync if changed"| files["Web root"]
        caddy["Caddy<br/>file_server + security headers"] --> files
    end

    subgraph edge["Cloudflare"]
        direction LR
        cfedge["Cloudflare edge<br/>DNS, TLS, HSTS, cache"]
        redirects["Other domains<br/>301 to https://nrcook.com"]
    end

    pub -->|"fetched by"| timer

    tunnel["Cloudflare Tunnel<br/>(outbound from the VM)"]

    visitor(["Visitor"]) -->|"https://nrcook.com"| cfedge
    visitor -.->|"www / alternate domains"| redirects
    redirects -.->|"browser follows 301"| cfedge
    cfedge --> tunnel --> caddy
```

## Publish path

1. Changes land on `main` through a reviewed pull request.
2. The `publish` workflow (`.github/workflows/publish.yml`) downloads the pinned Hugo release, verifies its checksum and runs `hugo --minify --gc`.
3. The workflow force-pushes the generated `public/` folder to the `publish` branch. CI owns that branch; never edit it by hand.
4. A timer on the web server checks `publish` every 15 minutes. If the commit changed, it syncs the built files into the web root. Nothing pushes into the server, and the server never runs Hugo.

Expect a change to appear about 15 minutes after a green build. Cloudflare's cache can add more, so hard-refresh when checking.

## Request path

1. A visitor's request reaches Cloudflare, which handles DNS, TLS, HSTS and caching.
2. The other domains the site owns get a 301 at the edge to `https://nrcook.com`, keeping the path and query string.
3. Cloudflare passes the request through a Cloudflare Tunnel that the server opens outbound. The server accepts no inbound web traffic, so Cloudflare is the only public way in.
4. Caddy serves the static files and adds the security headers, including the Content-Security-Policy. Missing pages get the site's `404.html`.

## What this means for changes

- **Static only.** There's no server-side code, database or mail. Dynamic features need a hosted third-party service or an architecture change.
- **Strict CSP.** Everything is self-hosted, with no inline scripts or styles. See the Constraints section of the [README](../README.md).
- **Server, Caddy and Cloudflare settings live outside this repo.** This repo only controls what Hugo builds.

This file sits outside `content/` and `static/`, so Hugo doesn't publish it.
