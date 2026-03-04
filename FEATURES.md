# CollegeCart - Features

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## Landing Page

The landing page includes the following sections:

- **Hero Section** — App download CTA with "Install App" and "Become a Partner" buttons
- **How It Works** — Step-by-step explainer section
- **Why Choose CollegeCart** — Benefits and value proposition
- **Supported Colleges** — List of colleges where CollegeCart operates
- **Download CTA** — App store download links
- **Responsive Navbar** — Mobile-friendly navigation with hamburger menu

## Partner System

CollegeCart has a full partner onboarding flow:

- **Partner Info Page** (`/partner`) — Information page for potential delivery partners
- **Partner Auth** (`/partner/auth`) — Signup, login, and forgot password for partners
- **Partner Application** (`/partner/apply`) — Multi-step form with KYC document upload (PAN, Aadhaar)
- **Partner Dashboard** (`/partner/dashboard`) — Dashboard for approved partners to manage deliveries and raise queries
- **Password Reset** (`/reset-password`) — Password recovery flow via email

## CCA (CollegeCart Admin)

Admin panel for managing the platform:

- **CCA Login** (`/cca`) — Secure admin login page
- **CCA Dashboard** (`/cca/dashboard`) — Manage partner applications, document requests, and support tickets
- Admin logout redirects to home page

## Support & Policies

- **Support Page** (`/support`) — Contact form for submitting support tickets
- **Exchange & Returns** (`/exchange-returns`) — Policy page for exchanges and returns
- **Terms & Conditions** (`/terms`) — Full terms and conditions page

## Payments

- Razorpay integration for payments

## Backend (Lovable Cloud)

The backend is powered by Lovable Cloud and includes:

- **partner_applications** — Stores partner signup data and KYC status
- **document_requests** — Admin-initiated document requests for partners
- **partner_queries** — Partner-raised support queries
- **support_tickets** — General user support tickets
- **user_roles** — Role-based access control (admin/user)
- Row-Level Security (RLS) policies on all tables
- Edge function for admin seeding

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Framer Motion
- React Router v6
- TanStack React Query
- Supabase (auth, database, storage, edge functions)
- Vercel Analytics
