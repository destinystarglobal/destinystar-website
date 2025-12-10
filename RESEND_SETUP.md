# Resend Email Setup Guide

## ✅ What's Been Implemented

The contact form is now fully integrated with **Resend** to send you email notifications when someone submits the project inquiry form.

### Features:
- ✅ Professional HTML email template
- ✅ All form data formatted nicely
- ✅ Reply-to set to customer's email
- ✅ Error handling (form still works even if email fails)
- ✅ Updated schema to match your form (multiple project types, text budget field)

## 🚀 Setup Instructions

### 1. Create a Resend Account
1. Go to [Resend.com](https://resend.com)
2. Sign up for a free account (100 emails/day free)
3. Verify your email address

### 2. Get Your API Key
1. Go to [Resend Dashboard](https://resend.com/api-keys)
2. Click "Create API Key"
3. Give it a name (e.g., "DestinyStar Website")
4. Copy the API key (starts with `re_`)

### 3. Add Domain (Required for Production)
1. Go to [Resend Domains](https://resend.com/domains)
2. Click "Add Domain"
3. Add your domain (e.g., `destinystar.com`)
4. Follow the DNS verification steps
5. Once verified, you can use `noreply@destinystar.com` or similar

**Note:** For testing, you can use Resend's default domain `onboarding@resend.dev`

### 4. Set Environment Variables

Create or update your `.env.local` file in the root directory:

```env
# Resend API Key (Required)
RESEND_API_KEY=re_your_api_key_here

# Email to receive contact form submissions (Required)
CONTACT_EMAIL=your-email@example.com

# From email address (Optional - defaults to onboarding@resend.dev)
# Use your verified domain email for production
RESEND_FROM_EMAIL=noreply@destinystar.com

# Site URL (for SEO)
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### 5. Test the Form
1. Start your development server: `npm run dev`
2. Fill out the contact form on your website
3. Submit the form
4. Check your email inbox (and spam folder)

## 📧 Email Template

The email includes:
- **Header** with gradient background
- **Contact Information** (name, email, phone, company)
- **Project Details** (type, industry, timeline, budget)
- **Design & Features** (preferences, key features)
- **Project Goals**
- **Existing Website** (if applicable)
- **Specific Requirements** (if provided)
- **Footer** with timestamp

## 🔧 Configuration Options

### Change Email Recipient
Update `CONTACT_EMAIL` in `.env.local`:
```env
CONTACT_EMAIL=your-email@example.com
```

### Change From Email Address
Update `RESEND_FROM_EMAIL` in `.env.local`:
```env
RESEND_FROM_EMAIL=noreply@destinystar.com
```

**Important:** The "from" email must be:
- A verified domain in Resend, OR
- Use `onboarding@resend.dev` for testing

### Customize Email Template
Edit `app/api/contact/route.ts` and modify the `emailHtml` variable.

## 🐛 Troubleshooting

### Emails Not Sending?
1. **Check API Key**: Make sure `RESEND_API_KEY` is set correctly
2. **Check Email Address**: Verify `CONTACT_EMAIL` is correct
3. **Check Resend Dashboard**: Look for errors in the Resend dashboard
4. **Check Console**: Look for errors in your server console
5. **Check Spam Folder**: Emails might be going to spam

### "Invalid API Key" Error
- Make sure your API key starts with `re_`
- Verify the key is active in Resend dashboard
- Check for extra spaces in `.env.local`

### "Domain Not Verified" Error
- For production, you must verify your domain in Resend
- For testing, use `onboarding@resend.dev` as the from email

### Form Works But No Email?
- Check server console for errors
- Verify environment variables are loaded (restart dev server after adding)
- Check Resend dashboard for delivery status

## 📊 Resend Limits

**Free Tier:**
- 100 emails per day
- 3,000 emails per month

**Paid Plans:**
- Start at $20/month for 50,000 emails
- See [Resend Pricing](https://resend.com/pricing) for details

## 🔒 Security Notes

1. **Never commit `.env.local`** to Git (it's already in `.gitignore`)
2. **Keep your API key secret**
3. **Use environment variables** in production (Vercel, Netlify, etc.)
4. **Verify your domain** for production use

## 🚀 Production Deployment

### Vercel
1. Go to your project settings
2. Add environment variables:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `RESEND_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`
3. Redeploy

### Netlify
1. Go to Site settings → Environment variables
2. Add the same variables
3. Redeploy

### Other Platforms
Add the environment variables in your hosting platform's settings.

## ✅ Checklist

Before going live:
- [ ] Resend account created
- [ ] API key obtained
- [ ] Domain verified (for production)
- [ ] Environment variables set
- [ ] Test email received successfully
- [ ] Form submission tested
- [ ] Error handling verified

## 🆘 Need Help?

- [Resend Documentation](https://resend.com/docs)
- [Resend Support](https://resend.com/support)




