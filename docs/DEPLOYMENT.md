# Deployment Guide

This site deploys automatically to Virtualmin via GitHub Actions when code is pushed to the `master` branch.

## Architecture

- **CI/CD**: GitHub Actions
- **Build**: Node.js (builds in GitHub Actions)
- **Artifacts**: Copied to Virtualmin server via SSH + rsync
- **Process Manager**: PM2 (auto-restart, logging)
- **Database**: PostgreSQL (production) / SQLite (local dev)
- **Storage**: Persistent directory at `/home/thehigglers/public_html/uploads`
- **Web Server**: Nginx or Apache (reverse proxy on port 80 → 3233)

## Deployment Flow

```
Push to master
      ↓
GitHub Actions: pnpm install + pnpm build
      ↓
Build outputs to dist/
      ↓
Upload dist/ to /home/thehigglers/public_html/dist via rsync
      ↓
PM2 restarts Node.js app
      ↓
App reads seed.prod.json, ensures schema exists
      ↓
Live!
```

## Environment Variables

On your Virtualmin server, the app needs these env vars (PM2 loads them):

```bash
# /home/thehigglers/public_html/.env (not tracked in git)
NODE_ENV=production
DATABASE_URL=postgresql://thehigglers_app:password@localhost:5432/thehigglers
UPLOADS_DIR=/home/thehigglers/public_html/uploads
```

## Database Migrations

EmDash handles schema creation and updates automatically on app startup by reading `seed.prod.json`. No manual migration steps needed.

If you need to reset the database:

```bash
sudo -u postgres dropdb thehigglers
sudo -u postgres createdb thehigglers
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE thehigglers TO thehigglers_app;"

# Restart app to rebuild schema
pm2 restart thehigglers --update-env
```

## Managing the App with PM2

On your Virtualmin server:

```bash
# View app status
pm2 list

# View real-time logs
pm2 logs thehigglers

# Restart app (useful after .env changes)
pm2 restart thehigglers --update-env

# Stop app
pm2 stop thehigglers

# Start app
pm2 start thehigglers

# Delete app
pm2 delete thehigglers

# Make PM2 auto-start on server reboot
pm2 startup
pm2 save
```

## Monitoring

Check app health:

```bash
# SSH to server
ssh user@your-server

# View logs
pm2 logs thehigglers

# Check CPU/memory
pm2 monit

# Verify PostgreSQL connection
psql postgresql://thehigglers_app:password@localhost:5432/thehigglers -c "SELECT 1"

# Check port 3233
curl http://localhost:3233
```

## Backups

During each deployment, the previous `dist/` is backed up:

```bash
ls -la /home/thehigglers/public_html/dist.backup.*
```

To restore a previous version:

```bash
cd /home/thehigglers/public_html
rm -rf dist
mv dist.backup.YYYYMMDD_HHMMSS dist
pm2 restart thehigglers --update-env
```

## Troubleshooting

**App won't start:**
```bash
pm2 logs thehigglers
```
Check for DATABASE_URL or missing dependencies.

**Database connection fails:**
- Verify DATABASE_URL in `.env`
- Check PostgreSQL: `systemctl status postgresql`
- Test: `psql postgresql://user:pass@localhost:5432/db`

**Port 3233 in use:**
```bash
sudo lsof -i :3233
sudo kill -9 <PID>
```

**Deployment fails in GitHub Actions:**
- Check that PROD_DATABASE_URL secret is set
- Verify SSH secrets (DEPLOY_KEY, DEPLOY_HOST, DEPLOY_USER, DEPLOY_PATH)
- Check rsync is installed on server: `which rsync`

**Uploads directory not writable:**
```bash
sudo chown -R $USER:$USER /home/thehigglers/public_html/uploads
chmod 755 /home/thehigglers/public_html/uploads
```


# Deployment commands
`EMDASH_TOKEN=ec_pat_N-6pZVmOQqlWRJX2lwTfzhTT3QakXTkjXtfR78HBQBU node scripts/sync-schema.mjs --url https://thehigglers.com --seed seed/seed.prod.json`


