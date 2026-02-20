# 🚀 DEPLOYMENT GUIDE

Your VC Intelligence Interface is ready to deploy! Choose your preferred method:

---

## ⚡ FASTEST: Deploy with Vercel CLI (2 minutes)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login
```bash
vercel login
```
(Follow the prompts to authenticate)

### Step 3: Deploy
```bash
vercel
```

### Step 4: Deploy to Production
```bash
vercel --prod
```

**Done!** Your app will be live at: `https://your-project.vercel.app`

---

## 🔗 RECOMMENDED: Deploy via GitHub + Vercel

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (name: `vc-intelligence-interface`)
3. **Don't** initialize with README (we already have files)

### Step 2: Push Your Code

```bash
cd "C:\Users\HP\OneDrive\Desktop\Xartup Fellowship"
git remote add origin https://github.com/YOUR_USERNAME/vc-intelligence-interface.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Vercel

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `vc-intelligence-interface` repo
4. Click "Deploy"

**That's it!** Vercel auto-detects Next.js and deploys in ~2 minutes.

---

## 📋 Pre-Deployment Checklist

✅ Build successful (`npm run build` passed)
✅ ESLint errors fixed
✅ All components working
✅ Enrichment API ready
✅ Git repository initialized
✅ `.gitignore` configured
✅ `vercel.json` configured

---

## 🔐 Environment Variables (Optional)

If you add real enrichment APIs later:

**In Vercel Dashboard:**
1. Go to Project Settings → Environment Variables
2. Add:
   - `OPENAI_API_KEY` = your_key
   - `ENRICHMENT_API_KEY` = your_key

**Or via CLI:**
```bash
vercel env add OPENAI_API_KEY
```

---

## 🎯 What You'll Get

- **Live URL**: `https://your-project.vercel.app`
- **Auto HTTPS**: Secure by default
- **Global CDN**: Fast worldwide
- **Auto Deployments**: Push to GitHub = auto deploy
- **Preview URLs**: Every PR gets a preview

---

## 🆘 Troubleshooting

### Issue: "Git remote already exists"
```bash
git remote remove origin
# Then add your GitHub URL
```

### Issue: "Authentication failed"
```bash
# Use Personal Access Token instead of password
# Generate at: https://github.com/settings/tokens
```

### Issue: Build fails on Vercel
- Check build logs in Vercel dashboard
- Ensure `package.json` dependencies are correct
- Build works locally? Should work on Vercel too

---

## ⚡ Quick Deploy Command

**One-liner to deploy right now:**

```bash
npx vercel --prod
```

---

## 📱 Post-Deployment

After deployment, test these features:
1. Browse companies page
2. Click company → Enrich button
3. Create a list
4. Save a search
5. Export list as CSV

---

**Need help?** The app is already built and ready. Just run `vercel` and you're live! 🎉
