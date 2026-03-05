# CollegeCart - Campus Delivery Platform

A modern web application for campus delivery services with partner management and admin dashboard.

## Tech Stack

- React 18 + TypeScript + Vite
- shadcn-ui + Tailwind CSS
- Supabase (Auth, Database, Storage)
- TanStack React Query
- React Router v6

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables
Create a `.env` file (copy from `.env.example`):
```env
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="your-anon-key"
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
VITE_ASSISTLOOP_AGENT_ID="your-agent-id" # Optional
```

### 3. Run Development Server
```bash
npm run dev
```

Visit http://localhost:8080

## Deployment to Vercel

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Import to Vercel
1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Vite

### Step 3: Add Environment Variables
In Vercel dashboard, add these environment variables:
- `VITE_SUPABASE_PROJECT_ID`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_URL`
- `VITE_ASSISTLOOP_AGENT_ID` (optional)

### Step 4: Deploy
Click "Deploy" and wait for build to complete.

### Step 5: Update Supabase Settings
In Supabase Dashboard > Authentication > URL Configuration:
- Add your Vercel URL to redirect URLs
- Update site URL

## Features

- 🏠 Landing page with service information
- 🤝 Partner application with KYC verification
- 📊 Partner dashboard
- 👨‍💼 Admin dashboard
- 🔐 Secure authentication
- 📁 Document management
- 🎫 Support ticket system
- 📱 Fully responsive

## Admin Access

- URL: `/cca`
- Email: `admin@collegecarts.in`
- Password: Set via Supabase Edge Function

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Project Structure

```
src/
├── components/     # React components
├── pages/         # Page components
├── lib/           # Utilities
└── integrations/  # Supabase integration

supabase/
├── migrations/    # Database schema
└── functions/     # Edge functions
```

## Security

- All environment variables are in `.gitignore`
- Row-Level Security (RLS) enabled on all tables
- Secure file upload with access control
- No hardcoded credentials

## Support

For issues, create a support ticket through the application.

## License

Proprietary - All rights reserved
