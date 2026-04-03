# Deployment Guide - QuickBooks Dashboard

Instructions for building and deploying the dashboard to production.

## 🏗️ Building for Production

### Step 1: Create Optimized Build
```bash
cd /home/anas-tanveer/client-desh-1
npm run build
```

This creates a `dist/` folder with:
- Minified HTML, CSS, JavaScript
- Optimized assets
- Pre-compressed files (gzip)
- Source maps (for debugging)

**Build Time:** ~30-60 seconds
**Output Size:** ~150-200KB (gzipped)

### Step 2: Preview Build Locally
```bash
npm run preview
```

Opens the production build at `http://localhost:4173/` for testing.

---

## ☁️ Deployment Options

### Option 1: Vercel (Recommended)
**Best for: Quick deployment, automatic updates, no ops knowledge needed**

#### Setup (5 minutes)
1. Create free account: https://vercel.com/signup
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Deploy:
   ```bash
   vercel
   ```
4. Follow prompts (accept defaults)

**Result:** Live at `your-project.vercel.app`

**Benefits:**
- ✅ Free tier with unlimited deployments
- ✅ Automatic HTTPS
- ✅ Preview URLs for each build
- ✅ GitHub integration (auto-deploy on push)
- ✅ Built-in analytics

---

### Option 2: Netlify
**Best for: GitHub integration, forms, edge functions**

#### Setup (5 minutes)
1. Create account: https://netlify.com/signup
2. Install CLI:
   ```bash
   npm install -g netlify-cli
   ```
3. Deploy:
   ```bash
   netlify deploy --prod
   ```

**Result:** Live at `your-site.netlify.app`

**Benefits:**
- ✅ Free tier with generous limits
- ✅ One-click GitHub deployment
- ✅ Serverless functions (for Phase 2 backend)
- ✅ Form handling built-in

---

### Option 3: GitHub Pages
**Best for: Portfolio projects, learning, free static hosting**

#### Setup (10 minutes)
1. Create GitHub repo (if not already)
2. Update `vite.config.js`:
   ```javascript
   export default {
     base: '/repo-name/',  // Change to your repo name
   }
   ```
3. Add deploy script to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
4. Run:
   ```bash
   npm install gh-pages --save-dev
   npm run deploy
   ```

**Result:** Live at `username.github.io/repo-name`

**Benefits:**
- ✅ Completely free
- ✅ GitHub integrated
- ✅ Good for portfolios
- ❌ No server-side functions (Phase 2 issue)

---

### Option 4: AWS S3 + CloudFront (Advanced)
**Best for: High-traffic, custom domains, advanced caching**

#### Setup (30 minutes)
```bash
# 1. Create S3 bucket
aws s3 mb s3://my-dashboard-bucket

# 2. Upload build
aws s3 cp dist s3://my-dashboard-bucket --recursive --acl public-read

# 3. Create CloudFront distribution (via console)

# 4. Point domain to CloudFront
# (via Route53 or your DNS provider)
```

**Benefits:**
- ✅ High availability
- ✅ Global CDN
- ✅ Very fast
- ❌ Costs $ (but low)
- ❌ More complex setup

---

### Option 5: Docker Container (For Teams)
**Best for: Internal deployments, containerized environments**

#### Create Dockerfile
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Build & Run
```bash
docker build -t quickbooks-dashboard .
docker run -p 80:80 quickbooks-dashboard
```

**Result:** Accessible at `http://localhost:80`

---

## 🔐 Production Best Practices

### Environment Variables
Create `.env.production` (for Phase 2 API integration):
```
VITE_API_URL=https://api.example.com
VITE_API_KEY=your-secret-key
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

### Security Headers
Add to your server/CDN config:
```
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Strict-Transport-Security: max-age=31536000
```

### Performance Optimization
- ✅ Gzip/Brotli compression (automatic)
- ✅ Image optimization (add later when needed)
- ✅ Lazy code splitting (for multiple pages)
- ✅ Cache assets for 1+ year
- ✅ Cache HTML for 5 minutes

### Monitoring
```bash
# Check build size
npm run build
# Look at dist/ folder size

# Analyze bundle
npm install --save-dev @vitejs/plugin-visualize
# Then configure in vite.config.js
```

---

## 📊 Post-Deployment Testing

### Checklist
- [ ] Dashboard loads in < 3 seconds
- [ ] All data displays correctly
- [ ] Charts render smoothly
- [ ] No console errors (F12)
- [ ] Mobile responsive (test on iPhone)
- [ ] Search input works
- [ ] Dropdown menus open
- [ ] Trends/badges visible
- [ ] Fonts load correctly
- [ ] Images (if any) display

### Performance
```bash
# Test with Google Lighthouse
# 1. Open DevTools (F12)
# 2. Go to Lighthouse tab
# 3. Generate report
# Target: 90+ on all metrics
```

---

## 🔄 CI/CD Pipeline (Automated Deploys)

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: npm install -g vercel
      - run: vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

**Result:** Every push to `main` auto-deploys!

---

## 📈 Scaling for Phase 2

When adding backend in Phase 2:

### API Integration Points
```javascript
// Current: Mock data
const data = dashboardData.revenue;

// Phase 2: Replace with API call
const { data, isLoading, error } = useQuery('revenue', 
  () => fetch('/api/revenue').then(r => r.json())
);
```

### Environment Variables
```bash
# .env.production
VITE_API_URL=https://api.production.com
```

### Deployment Strategy
1. Deploy frontend separately (Vercel/Netlify)
2. Deploy backend separately (Heroku/AWS/Azure)
3. Frontend calls backend via `VITE_API_URL`
4. No tight coupling = easy updates

---

## 🆘 Troubleshooting Deployment

### "Build fails with module not found"
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### "Assets return 404"
Check `base` setting in `vite.config.js`:
```javascript
export default {
  base: '/',  // or '/repo-name/' for GitHub Pages
}
```

### "Styles don't load"
Ensure Tailwind CSS compiled:
```bash
npm run build
# Check dist/index.html for <style> tags
```

### "Old version still showing"
Clear browser cache:
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- Or use incognito window

### "Analytics/monitoring shows errors"
Check:
1. Browser console (F12)
2. Server logs
3. Network requests (XHR tab)
4. CORS issues (if calling API)

---

## 💾 Backup & Rollback

### Keep Version History
```bash
git tag v1.0.0-production
git push origin v1.0.0-production
```

### Rollback to Previous Version
```bash
git checkout v1.0.0-production
npm run build
# Re-deploy
```

---

## 📞 Deployment Support

| Platform | Docs | Support |
|----------|------|---------|
| Vercel | [vercel.com/docs](https://vercel.com/docs) | ⭐⭐⭐ Excellent |
| Netlify | [docs.netlify.com](https://docs.netlify.com) | ⭐⭐⭐ Excellent |
| GitHub Pages | [pages.github.com](https://pages.github.com) | ⭐⭐ Good |
| AWS | [docs.aws.amazon.com](https://docs.aws.amazon.com) | ⭐⭐ Good (complex) |

---

## 🎉 Production Checklist

Before going live:

**Code**
- [ ] No console errors/warnings
- [ ] All data displays correctly
- [ ] Responsive design tested
- [ ] Performance optimized

**Configuration**
- [ ] Environment variables set
- [ ] API endpoints correct
- [ ] Security headers configured
- [ ] SSL/HTTPS enabled

**Monitoring**
- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics)
- [ ] Uptime monitoring
- [ ] Performance monitoring

**Documentation**
- [ ] Deployment URL documented
- [ ] Admin access documented
- [ ] Runbook for common issues
- [ ] Team notified

---

**Your dashboard is ready for the world! 🚀**
