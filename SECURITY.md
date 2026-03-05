# Security Policy

## Reporting Security Issues

If you discover a security vulnerability, please email the development team immediately. Do not create public GitHub issues for security vulnerabilities.

## Security Measures Implemented

### Authentication & Authorization
- Supabase Auth for secure user authentication
- Row-Level Security (RLS) policies on all database tables
- Role-based access control (RBAC) for admin/user separation
- Secure password reset flow with email verification

### Data Protection
- Environment variables for sensitive credentials
- No hardcoded passwords or API keys in source code
- Secure document upload with access control
- HTTPS-only communication with Supabase

### Input Validation
- Client-side validation with Zod schemas
- Server-side validation via Supabase RLS policies
- Sanitized user inputs
- File type and size validation for uploads

### Best Practices
- Regular dependency updates
- ESLint for code quality
- TypeScript for type safety
- Minimal console logging in production

## Security Checklist for Deployment

### Before Going Live

- [ ] Rotate all default credentials
- [ ] Set strong admin password (min 16 characters)
- [ ] Enable 2FA for Supabase dashboard access
- [ ] Review and test all RLS policies
- [ ] Set up rate limiting on auth endpoints
- [ ] Configure CORS properly
- [ ] Enable Supabase email verification
- [ ] Set up database backups
- [ ] Configure monitoring and alerts
- [ ] Review storage bucket policies
- [ ] Audit all environment variables
- [ ] Remove development-only code
- [ ] Enable HTTPS enforcement
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Review and minimize API permissions

### Environment Variables Security

Never commit these to version control:
- `VITE_SUPABASE_PUBLISHABLE_KEY` (safe to expose, but keep in .env)
- `SUPABASE_SERVICE_ROLE_KEY` (NEVER expose to client)
- `ADMIN_PASSWORD` (store in Supabase Edge Function secrets)

### Database Security

All tables have RLS enabled with these policies:
- Partners can only read/update their own applications
- Admins have full access via `has_role()` function
- Public can insert tickets/applications but cannot read them
- Document access is restricted to owners and admins

### File Upload Security

Storage buckets are configured with:
- File type restrictions (PDF, images only)
- File size limits
- Access control via RLS
- Secure signed URLs for downloads

## Monitoring

Set up monitoring for:
- Failed login attempts
- Unusual database access patterns
- Large file uploads
- API rate limit violations
- Error rates and exceptions

## Regular Maintenance

- Update dependencies monthly
- Review access logs weekly
- Rotate credentials quarterly
- Audit RLS policies quarterly
- Review and update this document as needed

## Compliance

This application handles:
- Personal Identifiable Information (PII)
- KYC documents (Aadhaar, PAN)
- Contact information

Ensure compliance with:
- Indian IT Act 2000
- Data Protection regulations
- KYC/AML requirements

## Contact

For security concerns, contact: [security@collegecarts.in]
