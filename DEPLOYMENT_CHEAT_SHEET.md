# Portfolio Deployment Cheat Sheet

## Live Site
- https://naveedkhaliq.com
- https://www.naveedkhaliq.com

## Active Git Branch
- codex/portfolio-refresh

## Local Workflow
Run from:
`C:\ai-workspace\projects\techpm-portfolio`

```powershell
git status
git add .
git commit -m "describe change"
git push origin codex/portfolio-refresh
```

## VPS Workflow
SSH into VPS:

```bash
ssh root@46.202.177.237
```

Go to project:

```bash
cd ~/apps/techpm-portfolio
```

Pull latest code:

```bash
git pull origin codex/portfolio-refresh
```

Install packages if needed:

```bash
npm install
```

Build app:

```bash
npm run build
```

Restart app:

```bash
pm2 restart techpm-portfolio
```

Check status:

```bash
pm2 status
```

## If PM2 App Stops
Start it again:

```bash
cd ~/apps/techpm-portfolio
pm2 start "npm run preview -- --host 0.0.0.0 --port 3020" --name techpm-portfolio
pm2 save
```

## Nginx
Test config:

```bash
nginx -t
```

Reload after config change:

```bash
systemctl reload nginx
```

Portfolio config file:

```bash
/etc/nginx/sites-available/techpm-portfolio
```

## SSL
Certbot renews automatically, but manual check:

```bash
certbot renew --dry-run
```

## Domain DNS
Hostinger DNS records:

- A -> `@` -> `46.202.177.237`
- CNAME -> `www` -> `naveedkhaliq.com`

## Current Hosting Notes
- App is running through `pm2`
- App serves on port `3020`
- Nginx proxies public traffic to `127.0.0.1:3020`
- Nginx uses:
  `proxy_set_header Host 127.0.0.1;`

## Important URLs To Test After Every Deploy
- https://naveedkhaliq.com
- https://naveedkhaliq.com/#/about
- https://naveedkhaliq.com/#/blog
- https://naveedkhaliq.com/resume-visual.html

## Recommended Post-Launch Improvements
- Upgrade VPS to Node 20
- Review DB/content issues
- Merge `codex/portfolio-refresh` into `master` when stable
