# Skip The Bot - Vercel Deployment Guide

This guide walks you through deploying Skip The Bot to Vercel, from one-click deployment to advanced configuration.

## Quick Start: One-Click Deploy

The fastest way to get Skip The Bot live is with a single click.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/classthandstrategies-ai/SKIP_THE_BOT)

Click the button above, authorize Vercel to access your GitHub account, and your app will be deployed in seconds.

**What happens when you click:**
1. Vercel clones the repository to your GitHub account
2. A new Vercel project is created and linked to your repo
3. The first deployment starts automatically
4. Your live app is assigned a Vercel domain (e.g., `skip-the-bot.vercel.app`)

---

## Manual Deployment

If you prefer more control or the one-click button doesn't work for you, follow these methods.

### Method 1: Via Vercel Dashboard (Recommended)

1. **Sign in to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account (or create an account)

2. **Create a new project**
   - Click "Add New..." → "Project"
   - Click "Import Git Repository"

3. **Select your repository**
   - Search for `SKIP_THE_BOT` or find it in your GitHub account
   - Click "Import"

4. **Configure the project**
   - **Project Name:** `skip-the-bot` (or any name you prefer)
   - **Framework:** Select "Other" (we'll configure manually)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Root Directory:** `./` (default)
   - **Environment Variables:** None required (this is a fully static site)

5. **Deploy**
   - Click "Deploy"
   - Wait 2-5 minutes for the build to complete
   - You'll be redirected to your deployment dashboard

### Method 2: Via Vercel CLI

If you prefer the command line, use the Vercel CLI to deploy.

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm install -g vercel
   ```

2. **Navigate to your project**
   ```bash
   cd skip-the-bot
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts**
   - Confirm you want to deploy to Vercel
   - Link to an existing Vercel project or create a new one
   - Accept the default settings (they match your build config)

5. **Wait for deployment**
   - The CLI will show real-time build logs
   - Once complete, you'll receive your live URL

### Method 3: Git Push Deployment (Continuous)

Once your repository is connected to Vercel, deployments happen automatically.

1. **Connect your GitHub repo** (via one-click or dashboard import)

2. **Enable auto-deployments**
   - Go to your project settings in Vercel
   - Under "Git," ensure "Deploy on push" is enabled for the `main` branch

3. **Deploy by pushing to main**
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```
   Vercel will automatically build and deploy your changes.

---

## Configuration Details

### Build Settings

These settings are pre-configured in `vercel.json` and match your deployment:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

**Build Process:**
- Installs dependencies with `npm install`
- Runs `npm run build` to compile your Vite app
- Deploys the `dist/` directory to Vercel's CDN

### SPA Routing

Single Page Application (SPA) routing is already configured in your `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

This ensures that all routes are handled by your frontend router (React Router), not by the server. No action needed on your part.

### Environment Variables

Skip The Bot is a fully static site with **no environment variables required**. All features work out of the box:

- ✅ Bot detection and skip buttons
- ✅ User identity tracking (localStorage)
- ✅ Company logo fetching (Clearbit API, graceful fallback)
- ✅ Analytics (built-in, no keys needed)

If you add features that require environment variables in the future:
1. Go to your Vercel project settings
2. Click "Environment Variables"
3. Add key-value pairs
4. Trigger a new deployment

---

## Post-Deployment Checklist

### Verify Your Deployment

1. **Check the Vercel Dashboard**
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click on your "skip-the-bot" project
   - Confirm the most recent deployment shows "Ready" status
   - Check the deployment log for any errors (click the deployment row)

2. **Test the Live App**
   - Visit your Vercel domain (e.g., `https://skip-the-bot.vercel.app`)
   - Test the bot detection and skip button functionality
   - Verify company logos load correctly
   - Test on mobile and desktop browsers

3. **Check Performance**
   - Use Vercel Analytics to monitor:
     - Page load times
     - Core Web Vitals
     - Geographic visitor distribution
   - Go to your project → "Analytics" tab

### Configure a Custom Domain (Optional)

To use your own domain instead of `skip-the-bot.vercel.app`:

1. **In Vercel**
   - Go to your project settings
   - Click "Domains"
   - Enter your custom domain (e.g., `skipthebot.com`)
   - Click "Add"

2. **Update Your DNS Records**
   - Vercel will show the DNS records you need to add
   - Log in to your domain registrar
   - Add the provided CNAME or A records
   - Wait 24-48 hours for DNS propagation

3. **Verify**
   - Vercel will automatically detect when DNS is configured
   - Once verified, your custom domain is live

### Enable Auto-Deployments

Automatic deployments are enabled by default when you import from GitHub.

**To verify:**
1. Go to your Vercel project settings
2. Click "Git"
3. Confirm "Deploy on push" is enabled for your main branch
4. Every push to `main` will trigger a new deployment

---

## Troubleshooting

### Build Is Failing

**Error: "Node version mismatch"**

Skip The Bot requires **Node 20 LTS** or later. If your build fails:

1. **Check Node version**
   ```bash
   node --version
   ```

2. **In Vercel, set the Node version**
   - Go to your project settings
   - Click "General" → "Environment"
   - Set "Node.js Version" to `20.x` (LTS)
   - Trigger a redeployment

3. **Locally, update Node**
   ```bash
   nvm install 20
   nvm use 20
   npm install
   npm run build
   ```

**Error: "npm install fails"**

- Check that `package-lock.json` is in your repository
- Verify all dependencies are correctly listed in `package.json`
- Try clearing Vercel's cache:
  - Go to project settings → "Git"
  - Click "Clear build cache"
  - Redeploy

### App Not Working After Deployment

**Issue: Routes return 404 or blank page**

SPA routing must be configured. Verify `vercel.json` exists with:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

If it's missing:
1. Create `vercel.json` in your project root with the above content
2. Push to GitHub
3. Vercel will auto-redeploy

**Issue: App loads but looks broken (missing styles/scripts)**

- Check the browser console for errors (F12 → Console tab)
- Verify the deployment log shows `dist/` files are included
- Clear your browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Try a different browser

### Company Logos Not Loading

Skip The Bot fetches company logos from the Clearbit API. If logos don't appear:

1. **Check network requests** (F12 → Network tab)
2. **Clearbit API status**
   - If Clearbit is down, logos won't load (graceful fallback shows initials)
   - This is expected and doesn't break the app
3. **Check the browser console** for CORS errors
4. **Verify the company name** is being passed correctly

If logos never load, verify your app is sending the correct company information to Clearbit.

---

## Monitoring & Updates

### GitHub Actions CI Pipeline

Every push to the `main` branch triggers GitHub Actions:

1. **Lint & Tests Run**
   - Code quality checks
   - Unit tests
   - Build verification

2. **View Results**
   - Go to your GitHub repo
   - Click "Actions" tab
   - Click the most recent workflow run

3. **Failing Checks**
   - Fix the issues locally
   - Push again to retrigger the pipeline

### Continuous Deployment Flow

```
You push to main
    ↓
GitHub Actions runs lint/tests
    ↓
Build succeeds
    ↓
Vercel auto-deploys
    ↓
Your live app is updated
```

### Monitor Vercel Analytics

1. **Enable Analytics** (optional but recommended)
   - Go to your Vercel project
   - Click "Analytics"
   - Toggle "Enable Vercel Analytics"

2. **View Performance Metrics**
   - **Core Web Vitals:** LCP, FID, CLS
   - **Request count & bandwidth:** Monitor usage
   - **Geographic data:** See where your users are

3. **Set Alerts** (optional)
   - Go to "Settings" → "Alerts"
   - Create alerts for build failures, performance issues, etc.

### Rollback a Deployment

If something goes wrong after a deployment:

1. **Find the previous good deployment**
   - Go to your project's "Deployments" tab
   - Look for the last successful deployment

2. **Click the three dots** on the previous deployment
3. **Select "Promote to Production"**
   - This reverts to the previous version instantly

4. **Fix the issue** in your code
5. **Push again** to deploy the fix

---

## Staying Updated

### Update Dependencies

Periodically update your dependencies to get bug fixes and security patches:

```bash
# Check for updates
npm outdated

# Update all dependencies
npm update

# Or use npm-check-interactive for a guided update
npx npm-check-interactive
```

### Monitor Security

- GitHub notifies you of vulnerable dependencies
- Vercel shows deployment logs if builds fail due to security issues
- Use `npm audit` to check for vulnerabilities:
  ```bash
  npm audit
  npm audit fix
  ```

---

## Support & Resources

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Vercel Community:** [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)
- **Skip The Bot Issues:** [github.com/classthandstrategies-ai/SKIP_THE_BOT/issues](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/issues)

---

## FAQ

**Q: How much does Vercel cost?**
A: Vercel is free for hobby projects. Pro plans start at $20/month for advanced features. You only pay if you exceed free tier limits (which is rare for small projects).

**Q: Can I use a different domain?**
A: Yes. See "Configure a Custom Domain" section above.

**Q: How often can I deploy?**
A: Unlimited. Deploy as many times as you want with no additional cost on the free tier.

**Q: Will my data be lost if I delete the Vercel project?**
A: Deleting a Vercel project only removes the hosted app and deployment history. Your GitHub repository remains intact. You can redeploy anytime.

**Q: Can I use environment variables?**
A: Yes, but this app doesn't need them. If you add features that require them, add them via Vercel project settings.

**Q: How do I run locally?**
A: 
```bash
git clone https://github.com/classthandstrategies-ai/SKIP_THE_BOT.git
cd SKIP_THE_BOT
npm install
npm run dev
```
Then visit `http://localhost:5173`.

---

**Last Updated:** June 2026

For the most up-to-date Vercel documentation, always refer to [vercel.com/docs](https://vercel.com/docs).
