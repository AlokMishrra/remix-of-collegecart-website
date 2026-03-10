# 🔐 Vercel OAuth 2.0 Device Flow Login Guide

## 🆕 New Login Process (Updated March 2026)

Vercel now uses **OAuth 2.0 Device Flow** for more secure authentication. Here's how to login and deploy:

## Step 1: Start Login Process
Open your terminal and run:
```bash
cd remix-of-collegecart-website
vercel login
```

## Step 2: Choose Login Method
You'll see this menu:
```
? Log in to Vercel (Use arrow keys)
> Continue with GitHub
  Continue with GitLab
  Continue with Bitbucket
  Continue with Email
  Continue with SAML Single Sign-On
```

**Recommended: Choose "Continue with GitHub"**
- Use arrow keys to select
- Press Enter

## Step 3: OAuth Device Flow
After selecting your method, you'll see something like:
```
> To sign in to Vercel CLI, use your web browser to visit:
  https://vercel.com/login/device

> Enter the following code: ABCD-EFGH
```

## Step 4: Complete Authentication
1. **Open your web browser**
2. **Go to:** https://vercel.com/login/device
3. **Enter the code** shown in your terminal (e.g., ABCD-EFGH)
4. **Sign in** with your chosen method (GitHub, Email, etc.)
5. **Authorize** Vercel CLI access
6. **Return to terminal** - you should see "Success!"

## Step 5: Deploy Your Site
After successful login, run:
```bash
vercel --prod
```

Answer the deployment questions:
- Set up and deploy? → **Y**
- Which scope? → **Select your username**
- Link to existing project? → **N**
- Project name? → **collegecart-website**
- Code location? → **Press Enter**

## Step 6: Success! 🎉
Your site will be deployed and you'll get a URL like:
```
✅ Production: https://collegecart-website-xyz.vercel.app
```

---

## 🔧 Troubleshooting

### Issue: "Code expired"
**Solution:** The device code expires after a few minutes. Just run `vercel login` again to get a new code.

### Issue: "Authentication failed"
**Solution:** 
1. Make sure you're using the correct code
2. Check you're signed into the right account in your browser
3. Try a different login method

### Issue: Browser doesn't open automatically
**Solution:** Manually copy the URL and code from terminal to your browser

---

## 🚀 Quick Commands Summary
```bash
# Navigate to project
cd remix-of-collegecart-website

# Login with new OAuth flow
vercel login

# Deploy to production
vercel --prod
```

## 📱 Mobile/Different Device Login
The OAuth Device Flow allows you to:
- Use any browser-capable device to authenticate
- Sign in from your phone if needed
- More secure than previous methods

---

## ⚡ Alternative: Drag & Drop Method
If CLI login is problematic, you can still use:
1. Go to https://vercel.com/new
2. Drag your `dist` folder
3. Click Deploy

**Your website is ready to deploy with the new secure OAuth flow!** 🔐