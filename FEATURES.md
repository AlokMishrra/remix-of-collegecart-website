# CollegeCart - Features

## 🏠 Landing Page
- Hero section with app download CTA
- "How It Works" explainer section
- "Why Choose CollegeCart" benefits section
- Supported colleges listing
- Download CTA with app store links
- Responsive navbar with mobile menu

## 🤝 Partner System
- **Partner Registration** (`/partner`) — Information page for potential delivery partners
- **Partner Auth** (`/partner/auth`) — Signup & login for partners
- **Partner Application** (`/partner/apply`) — Multi-step application form with KYC document upload (PAN, Aadhaar)
- **Partner Dashboard** (`/partner/dashboard`) — Dashboard for approved partners to manage deliveries and raise queries
- **Forgot Password** — Password reset flow via email for partners

## 🔐 CCA (CollegeCart Admin)
- **CCA Login** (`/cca`) — Secure admin login page
- **CCA Dashboard** (`/cca/dashboard`) — Admin dashboard to manage partner applications, document requests, and support tickets
- Logout redirects to home page

## 📞 Support
- **Support Page** (`/support`) — Contact form for users to submit support tickets
- **Exchange & Returns** (`/exchange-returns`) — Policy page for exchanges and returns

## 📄 Legal
- **Terms & Conditions** (`/terms`) — Full terms and conditions page

## 💳 Payments
- Razorpay integration for payments (Book Pani Puri button)

## 🗄️ Backend (Lovable Cloud)
- **partner_applications** — Stores partner signup data and KYC status
- **document_requests** — Admin-initiated document requests for partners
- **partner_queries** — Partner-raised support queries
- **support_tickets** — General user support tickets
- **user_roles** — Role-based access control (admin/user)
- Row-Level Security (RLS) policies on all tables
- Edge function for admin seeding

## 🛠️ Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- Framer Motion (animations)
- React Router v6
- TanStack React Query
- Supabase (auth, database, storage, edge functions)
- Vercel Analytics
