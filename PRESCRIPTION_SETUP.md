# Prescription Survey System - Setup Instructions

## 🚀 Quick Start

### 1. Set Up Supabase Database

1. Go to [https://supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Once your project is created, go to the SQL Editor
4. Copy and paste the contents of `supabase-schema.sql` into the SQL editor
5. Run the SQL to create all necessary tables

### 2. Get Supabase Credentials

1. In your Supabase project, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)
   - **service_role key** (starts with `eyJ...` - keep this secret!)

### 3. Update Environment Variables

Open `.env.local` and replace the Supabase placeholders:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

The Stripe keys are already configured.

### 4. Restart Development Server

```bash
# Stop the current dev server (Ctrl+C)
pnpm dev
```

## ✅ What's Been Implemented

### Frontend
- ✅ Multi-step prescription dialog (7 steps)
  - Personal information
  - Medical history
  - Allergies
  - Past medications
  - Weight information
  - Product selection (Tirzepatide or Retatrutide)
  - Subscription checkout ($240/month)
- ✅ Updated homepage button: "Get a Prescription"
- ✅ Admin dashboard at `/admin`
- ✅ Subscription success page

### Backend
- ✅ Supabase database schema
- ✅ API route: `/api/prescriptions` (save & retrieve)
- ✅ API route: `/api/subscriptions` (retrieve)
- ✅ API route: `/api/create-subscription-checkout` (Stripe)
- ✅ Stripe subscription integration ($240/month)

### Database Tables
- ✅ `prescriptions` - Stores all prescription survey data
- ✅ `subscriptions` - Tracks monthly subscriptions
- ✅ `orders` - Ready for future regular product orders

## 📋 How It Works

1. **User clicks "Get a Prescription"** on homepage
2. **7-step survey** collects all required information
3. **Product selection** between Tirzepatide or Retatrutide
4. **Checkout** redirects to Stripe for $240/month subscription
5. **Data saved** to Supabase database
6. **Admin dashboard** shows all prescriptions and subscriptions

## 🔐 Admin Dashboard

Access at: `http://localhost:3000/admin`

Features:
- View all prescriptions
- View all subscriptions
- Search by name or email
- Export to CSV
- Revenue statistics

## 🎯 Next Steps (Optional)

1. Add authentication to `/admin` route
2. Add email notifications for new prescriptions
3. Implement prescription approval workflow
4. Add Stripe webhook handler for subscription events
5. Create customer portal for managing subscriptions

## 🐛 Troubleshooting

**"Failed to save prescription"**
- Check that Supabase credentials are correct in `.env.local`
- Verify the SQL schema was run successfully

**Stripe errors**
- Ensure Stripe keys are correct
- Check that you're using live keys (not test keys)

**Admin dashboard shows no data**
- Submit a test prescription first
- Check browser console for API errors
