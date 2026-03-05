# Deploy to Vercel - Quick Guide

## Prerequisites
- GitHub account
- Vercel account (free)
- Supabase project set up

## Step-by-Step Deployment

### 1. Prepare for Deployment

Check that everything is ready:
```bash
# Build the project to verify it works
npm run build

# Should complete without errors
```

### 2. Push to GitHub

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Ready for deployment"

# Add your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

### 3. Import to Vercel

1. Go to https://vercel.com
2. Click "Add New..." → "Project"
3. Click "Import Git Repository"
4. Select your GitHub repository
5. Click "Import"

### 4. Configure Project

Vercel will auto-detect Vite configuration. Verify:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 5. Add Environment Variables

Click "Environment Variables" and add:

```
VITE_SUPABASE_PROJECT_ID = jvkdhfdhmvzrwjwhtyhu
VITE_SUPABASE_PUBLISHABLE_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2a2RoZmRobXZ6cndqd2h0eWh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2NzcxNDMsImV4cCI6MjA4ODI1MzE0M30.cX7eLOUYWKspN_sBqTK5_ELIJDbJ2OjsWPuctUAhseQ
VITE_SUPABASE_URL = https://jvkdhfdhmvzrwjwhtyhu.supabase.co
VITE_ASSISTLOOP_AGENT_ID = a1390277-017b-46f8-9d97-4ea77b8581f3
```

**Important**: Add these for all environments (Production, Preview, Development)

### 6. Deploy

1. Click "Deploy"
2. Wait for build to complete (usually 1-2 minutes)
3. You'll get a URL like: `https://your-project.vercel.app`

### 7. Update Supabase Settings

**IMPORTANT**: After deployment, update Supabase:

1. Go to https://supabase.com/dashboard/project/jvkdhfdhmvzrwjwhtyhu
2. Navigate to **Authentication** → **URL Configuration**
3. Add your Vercel URL:
   - **Site URL**: `https://your-project.vercel.app`
   - **Redirect URLs**: Add `https://your-project.vercel.app/**`

### 8. Test Your Deployment

Visit your Vercel URL and test:
- ✅ Landing page loads
- ✅ Partner signup works
- ✅ Admin login works at `/cca`
- ✅ File uploads work
- ✅ All routes work on refresh

## Automatic Deployments

Every time you push to GitHub:
- Vercel automatically builds and deploys
- Preview deployments for pull requests
- Production deployment for main branch

## Custom Domain (Optional)

1. In Vercel dashboard, go to **Settings** → **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Update Supabase redirect URLs with new domain

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Verify all environment variables are set
- Try building locally: `npm run build`

### 404 on Routes
- `vercel.json` should handle this automatically
- Check that `vercel.json` exists in your repo

### Supabase Connection Issues
- Verify environment variables are correct
- Check Supabase project is not paused
- Verify redirect URLs in Supabase settings

### Admin Login Doesn't Work
- Verify admin user exists in Supabase
- Check password is correct: `admin123`
- Check browser console for errors

## Environment Variables Reference

Copy these exactly as shown:

```bash
VITE_SUPABASE_PROJECT_ID="jvkdhfdhmvzrwjwhtyhu"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2a2RoZmRobXZ6cndqd2h0eWh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2NzcxNDMsImV4cCI6MjA4ODI1MzE0M30.cX7eLOUYWKspN_sBqTK5_ELIJDbJ2OjsWPuctUAhseQ"
VITE_SUPABASE_URL="https://jvkdhfdhmvzrwjwhtyhu.supabase.co"
VITE_ASSISTLOOP_AGENT_ID="a1390277-017b-46f8-9d97-4ea77b8581f3"
```

## Post-Deployment Checklist

- [ ] Application deployed successfully
- [ ] All environment variables added
- [ ] Supabase redirect URLs updated
- [ ] Admin login tested
- [ ] Partner signup tested
- [ ] File uploads tested
- [ ] All routes work on refresh
- [ ] Mobile responsive checked

## Support

If you encounter issues:
1. Check Vercel build logs
2. Check browser console for errors
3. Verify Supabase settings
4. Check environment variables

## Success!

Your CollegeCart application is now live on Vercel! 🎉

Share your URL: `https://your-project.vercel.app`
