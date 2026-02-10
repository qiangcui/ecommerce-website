# Cloudflare Tunnel – static public URL

The app runs on your machine (port 4000). The **cloudflared** service in Docker connects it to Cloudflare and gives you a **static URL** (e.g. `https://ecommerce-dev.yourdomain.com`).

## 1. Create a tunnel and get a static URL

1. Open **Cloudflare Zero Trust**: [one.dash.cloudflare.com](https://one.dash.cloudflare.com) (or Cloudflare Dashboard → Zero Trust).
2. Go to **Networks** → **Tunnels** → **Create a tunnel**.
3. Choose **Cloudflared** and name the tunnel (e.g. `ecommerce-dev`).
4. **Public hostname**: Add a hostname. You need a domain in Cloudflare (add your domain in the main Cloudflare dashboard if needed).
   - **Subdomain**: e.g. `ecommerce-dev`
   - **Domain**: your domain (e.g. `yourdomain.com`) or a free tunnel domain if available
   - **Service type**: HTTP
   - **URL**: `http://host.docker.internal:4000`  
     (The connector runs in Docker and forwards to your app on the host.)
5. Complete the wizard. Copy the **installer token** (long string starting with `eyJ...`).

## 2. Configure the project

1. In the **ecommerce-website** root `.env`, set:
   ```env
   CLOUDFLARE_TUNNEL_TOKEN=eyJ...your_token_here...
   ```
2. Start the app so it listens on 4000:
   ```bash
   cd backend && npm run dev
   ```
3. Start Postgres and the tunnel:
   ```bash
   docker compose up -d
   ```

Your backend is then available at the static URL you chose (e.g. `https://ecommerce-dev.yourdomain.com`). Use it for Stripe webhooks, Clover app Site URL, etc.

## No domain?

If you don’t have a domain in Cloudflare yet, add one (Cloudflare → Add site) or use a subdomain Cloudflare provides for tunnels. The exact option depends on your Cloudflare plan; the token-based setup above works once you have a hostname assigned to the tunnel.
