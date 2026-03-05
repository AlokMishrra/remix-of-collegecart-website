# Fix Email Rate Limit Error

## Problem
Getting "Email rate limit exceeded" error when signing up.

## Quick Fix (Recommended for Development)

### Option 1: Disable Email Confirmation

1. Go to: https://supabase.com/dashboard/project/jvkdhfdhmvzrwjwhtyhu
2. Click **Authentication** in left sidebar
3. Click **Providers**
4. Click **Email** provider
5. **Uncheck** "Confirm email"
6. Click **Save**

Now users can sign up without email verification!

### Option 2: Increase Rate Limits

1. Go to: https://supabase.com/dashboard/project/jvkdhfdhmvzrwjwhtyhu
2. Click **Authentication** in left sidebar
3. Click **Rate Limits**
4. Increase these limits:
   - **Signup**: Change from default (e.g., 10/hour) to 100/hour
   - **Email**: Change from default to higher value
5. Click **Save**

## What Changed in Code

I've updated the signup code to:
- ✅ Handle rate limit errors gracefully
- ✅ Show clear error message
- ✅ Auto-redirect if email confirmation is disabled
- ✅ Suggest logging in if account already exists

## Testing After Fix

1. Go to http://localhost:8080/partner/auth
2. Click "Sign Up"
3. Enter email and password
4. Should work without rate limit error

## For Production

**Recommended Settings:**

### Email Confirmation
- **Development**: Disabled (for easier testing)
- **Production**: Enabled (for security)

### Rate Limits
- **Signup**: 20-50 per hour per IP
- **Email**: 10-20 per hour per email
- **Login**: 50-100 per hour per IP

## Current Status

- ✅ Code updated to handle rate limit errors
- ⏳ Need to disable email confirmation in Supabase
- ⏳ Or increase rate limits in Supabase

## Quick Steps

1. Open: https://supabase.com/dashboard/project/jvkdhfdhmvzrwjwhtyhu/auth/providers
2. Click "Email" provider
3. Uncheck "Confirm email"
4. Save
5. Try signup again - should work!

## Alternative: Wait and Retry

If you don't want to change settings:
- Wait 5-10 minutes
- Try signing up again
- Or try with a different email address

## Verification

After applying fix:
- ✅ Signup works without rate limit error
- ✅ User is auto-logged in (if confirmation disabled)
- ✅ Redirected to application form
- ✅ Can create multiple test accounts

---

**Recommended**: Disable email confirmation for development, enable for production.
