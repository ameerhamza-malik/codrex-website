# GitHub & Vercel Deployment Guide

## 📦 Step 1: Push to GitHub

### 1. Initialize Git (if not already done)
```powershell
cd D:\Projects\Codrex
git init
```

### 2. Add all files
```powershell
git add .
```

### 3. Commit
```powershell
git commit -m "Initial commit: Codrex portfolio website"
```

### 4. Create GitHub Repository
- Go to https://github.com/new
- Repository name: `codrex-website` (or any name)
- Description: "Enterprise Automation & AI Development Portfolio"
- Make it **Public** (for free Vercel hosting)
- Don't initialize with README (you already have files)
- Click **Create repository**

### 5. Push to GitHub
```powershell
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/codrex-website.git
git branch -M main
git push -u origin main
```

---

## 🚀 Step 2: Deploy to Vercel

### Method 1: Via Vercel Website (Easiest)

1. **Go to Vercel**
   - Visit https://vercel.com
   - Click **Sign Up** or **Login**
   - Use **Continue with GitHub** (recommended)

2. **Import Your Repository**
   - Click **Add New...** → **Project**
   - Select your GitHub repository `codrex-website`
   - Click **Import**

3. **Configure Project**
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** `./` (leave default)
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

4. **Environment Variables** (Optional for now)
   - Click **Add Environment Variable** if you need to add EmailJS keys
   - For now, skip this (you can add later)

5. **Deploy!**
   - Click **Deploy**
   - Wait 1-2 minutes
   - Your site will be live! 🎉

### Method 2: Via Vercel CLI

```powershell
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - What's your project's name? codrex-website
# - In which directory? ./ (press Enter)
# - Override settings? N

# Deploy to production
vercel --prod
```

---

## 🌐 Step 3: After Deployment

### 1. Get Your Live URL
Vercel will give you a URL like:
- `https://codrex-website.vercel.app`
- Or custom domain: `https://codrex.tech`

### 2. Update SEO URLs
Replace all instances of `https://codrex.tech/` in `index.html` with your actual Vercel URL.

**Find and replace in index.html:**
```
Find:    https://codrex.tech/
Replace: https://your-project-name.vercel.app/
```

### 3. Test Your Live Site
- ✅ Check all sections load
- ✅ Test contact form (if EmailJS is configured)
- ✅ Test project modals
- ✅ Check mobile responsiveness
- ✅ Verify sitemap: `yoursite.vercel.app/sitemap.xml`
- ✅ Verify robots.txt: `yoursite.vercel.app/robots.txt`

### 4. Add Custom Domain (Optional)
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain (e.g., `codrex.tech`)
3. Follow DNS instructions from your domain registrar

---

## 🔧 Continuous Deployment

Once connected, Vercel automatically:
- ✅ Deploys on every `git push` to main branch
- ✅ Creates preview deployments for pull requests
- ✅ Shows deployment status on GitHub commits

To update your site:
```powershell
# Make changes to your code
git add .
git commit -m "Update: description of changes"
git push

# Vercel will automatically redeploy! 🚀
```

---

## 📊 Post-Deployment SEO

### 1. Google Search Console
- Go to https://search.google.com/search-console
- Add property: `https://your-site.vercel.app`
- Verify ownership (Vercel makes this easy)
- Submit sitemap: `https://your-site.vercel.app/sitemap.xml`

### 2. Test SEO
- **Rich Results Test:** https://search.google.com/test/rich-results
- **Mobile-Friendly Test:** https://search.google.com/test/mobile-friendly
- **PageSpeed Insights:** https://pagespeed.web.dev/

### 3. Share Your Site!
Your OG images will now work when sharing on:
- LinkedIn
- Facebook
- Twitter
- Discord/Slack

---

## 🔐 Environment Variables (For EmailJS)

If you want to hide EmailJS credentials:

### 1. Create `.env` file locally:
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 2. Update `Contact.jsx`:
```javascript
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
```

### 3. Add to Vercel:
- Project Settings → Environment Variables
- Add each variable
- Redeploy

---

## 📋 Quick Checklist

Before deploying:
- [ ] `.gitignore` is configured (already done ✅)
- [ ] All sensitive data removed from code
- [ ] `package.json` has correct scripts
- [ ] Test build locally: `npm run build && npm run preview`
- [ ] Update README.md with project info

After deploying:
- [ ] Site loads correctly
- [ ] All sections work
- [ ] Forms function (if configured)
- [ ] Submit sitemap to Google
- [ ] Share on social media

---

## 🆘 Troubleshooting

### Build fails on Vercel
- Check Node version: Vercel uses Node 18+
- Check build logs in Vercel dashboard
- Test locally: `npm run build`

### 404 on page refresh
- Vite handles this automatically
- Vercel should auto-configure for SPA

### Environment variables not working
- Make sure they start with `VITE_`
- Redeploy after adding variables
- Use `import.meta.env.VITE_YOUR_VAR`

---

## 🎉 You're Ready!

Your site will be live at:
- **Vercel URL:** `https://[project-name].vercel.app`
- **Custom domain:** Configure in Vercel settings

**Performance:**
- ⚡ Lightning-fast global CDN
- 📱 Automatic HTTPS
- 🔄 Auto-deployments on push
- 🌍 Edge network worldwide

---

**Next command to run:**
```powershell
git init
git add .
git commit -m "Initial commit: Codrex portfolio website"
```

Then create GitHub repo and push! 🚀
