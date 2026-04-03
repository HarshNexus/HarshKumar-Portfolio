# Deployment Guide

## 🚀 Deploy Your Portfolio

### Prerequisites
- Complete and tested local development (`npm run dev`)
- GitHub repository (recommended)
- One of the deployment platforms below

---

## Option 1: Vercel (Recommended ⭐)

**Best for**: Automatic deployments, custom domains, best performance

### Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repo
   - Vercel will auto-detect Vite settings

3. **Deploy**
   - Click "Deploy"
   - Your site is live in 30 seconds!

4. **Custom Domain** (Optional)
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Follow DNS instructions

### Advantages
- Zero-config deployment
- Automatic HTTPS
- Free SSL certificate
- Blazing fast CDN
- Environment variables support
- Analytics included

---

## Option 2: Netlify

**Best for**: Git-based deployment, easy rollbacks, free tier generous

### Steps

1. **Build Project**
   ```bash
   npm run build
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select GitHub
   - Choose your repository

3. **Configure Build**
   - Base directory: `/`
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click Deploy

4. **Custom Domain**
   - Go to Settings → Domain management
   - Add custom domain
   - Update DNS records

### Environment Variables
```bash
# If needed, add in Netlify UI:
Site Settings → Build & Deploy → Environment
```

### Advantages
- Preview deployments for each PR
- Automatic branch deployments
- Easy rollback to previous versions
- Form handling included
- Generous free tier

---

## Option 3: GitHub Pages

**Best for**: Free hosting, simple setup, GitHub integration

### Steps

1. **Modify vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/repository-name/', // If not user page
     // ... rest of config
   });
   ```

2. **Build Project**
   ```bash
   npm run build
   ```

3. **Create GitHub Actions Workflow**
   
   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm ci
         - run: npm run build
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

4. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Folder: root

### Custom Domain with GitHub Pages
1. Buy domain or use existing
2. Add CNAME file in `public/`:
   ```
   yourdomain.com
   ```
3. Update DNS records:
   - Point 'www' to `yourusername.github.io`
   - Or use GitHub's nameservers

### Advantages
- Free hosting
- Integrated with GitHub
- No additional service signup
- Simple workflow

---

## Option 4: Docker + Self-Hosted

**Best for**: Full control, custom server setup

### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
RUN npm install -g serve
COPY --from=builder /app/dist /app/dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Build & Deploy
```bash
# Build image
docker build -t harsh-portfolio .

# Run container
docker run -p 3000:80 harsh-portfolio

# Push to Docker Hub
docker push yourusername/harsh-portfolio
```

---

## Pre-Deployment Checklist

- [ ] All content is accurate and up-to-date
- [ ] Links are working (GitHub, LinkedIn, email)
- [ ] Resume PDF is in correct location
- [ ] Images are optimized
- [ ] No console errors: `npm run build`
- [ ] Mobile responsive tested
- [ ] Lighthouse score > 90
- [ ] All pages load quickly
- [ ] Contact form works (if implemented)
- [ ] Social links verified

---

## Performance Optimization

### Optimize Build Size
```bash
npm run build
# Check size
ls -lh dist/
```

### Reduce CSS Bundle
- Unused CSS is removed by PurgeCSS automatically
- Check `tailwind.config.js` content paths

### Minify Assets
- Vite automatically minifies in production
- Use `npm run build` before deploying

### Enable Compression
- Most hosting platforms enable gzip automatically
- For custom servers, enable in nginx/apache

### CDN for Assets
- All major platforms include CDN
- Images served from edge locations globally

---

## Domain & DNS Setup

### DNS Records Needed
```
# For root domain (example.com)
A record: points to hosting provider's IP
CNAME record: www → example.com

# For subdomain (portfolio.example.com)
CNAME record: portfolio → [hosting provider domain]
```

### SSL Certificate
- ✅ Automatic with Vercel
- ✅ Automatic with Netlify
- ✅ Automatic with GitHub Pages
- Manual setup needed for self-hosted

---

## Post-Deployment

### Analytics Setup (Google Analytics)

1. Create GA4 property
2. Get Measurement ID
3. Add to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXX');
   </script>
   ```

### Submit to Search Engines

1. **Google Search Console**
   - Add your domain
   - Submit sitemap.xml
   - Verify ownership

2. **Bing Webmaster Tools**
   - Similar process to GSC
   - Import from Google if easier

### Monitor Performance
- Set up error tracking (Sentry)
- Monitor uptime (UptimeRobot)
- Check analytics regularly

---

## Troubleshooting

### Build fails locally but works remotely
- Check Node version matches
- Ensure .env variables are set
- Clear cache: `rm -rf node_modules && npm install`

### Website runs slow
- Optimize images
- Enable compression
- Use CDN
- Check Lighthouse report

### Custom domain not working
- Wait 24-48 hours for DNS propagation
- Check DNS records in domain registrar
- Verify SSL certificate is valid

### Deploy fails on platform
- Check build logs
- Ensure `package.json` scripts are correct
- Verify environment variables are set

---

## Rollback Strategy

### Vercel
- Dashboard → Deployments
- Click "Redeploy" on previous version

### Netlify
- Site settings → Deploys
- Click "Publish deploy" on previous version

### GitHub Pages
- Push new code to main branch
- Or create release branch

---

## Keep Your Portfolio Updated

### Best Practices
1. Update projects quarterly
2. Add new achievements as they happen
3. Keep GitHub links current
4. Update resume every 6 months
5. Test links monthly
6. Monitor analytics

### Automation
- Set calendar reminders for updates
- Use git workflow for version control
- Test before deploying

---

## Need Help?

- **Vercel**: [docs.vercel.com](https://docs.vercel.com)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **GitHub Pages**: [pages.github.com](https://pages.github.com)
- **Vite**: [vitejs.dev](https://vitejs.dev)

---

**Your portfolio is now live! 🎉 Share it with recruiters and keep shipping!**
