# Email Setup Guide - Formspree Integration

## What is Formspree?
Formspree is a free service that captures form submissions and sends them to your email. No backend or server required!

## Setup Instructions

### Step 1: Create a Formspree Account
1. Visit **https://formspree.io/**
2. Click **"Sign Up"** (or **"Get Started"**)
3. Sign up with your email (danielgyebi17@gmail.com) or GitHub account

### Step 2: Create a New Form
1. After logging in, click **"New Form"** or **"Create"**
2. Enter your form name (e.g., "GWS Electronics Contact")
3. Set the email address to: **danielgyebi17@gmail.com**
4. Click **"Create"**

### Step 3: Get Your Form ID
1. Formspree will show you your form endpoint
2. It will look like: `https://formspree.io/f/YOUR_FORM_ID`
3. Copy the `YOUR_FORM_ID` part (it's a unique identifier)

### Step 4: Update the Website Forms
Replace `xyzgzqvd` in both files with your actual form ID:

**File 1: `/workspaces/GWS-Electronics/public/contact.html`**
- Find: `action="https://formspree.io/f/xyzgzqvd"`
- Replace with: `action="https://formspree.io/f/YOUR_FORM_ID"`

**File 2: `/workspaces/GWS-Electronics/public/index.html`**
- Find: `action="https://formspree.io/f/xyzgzqvd"`
- Replace with: `action="https://formspree.io/f/YOUR_FORM_ID"`

### Step 5: Test the Forms
1. Go to your website's contact page
2. Fill out and submit the form
3. Check your email (danielgyebi17@gmail.com)
4. You should receive the submission within 1-2 minutes

### Step 6: Enable Email Notifications (Optional)
In Formspree dashboard:
1. Go to your form settings
2. Enable **"Email Notifications"** to get notified of each submission
3. You can also set up auto-replies to users

## Form Fields Supported
The forms will automatically capture:
- **Name** - User's name
- **Email** - User's email address
- **Subject** (Contact page only) - Subject of inquiry
- **Message** - The user's message
- **Phone** (Contact page only) - User's phone number

## Notes
- Formspree is completely free for up to 50 submissions per month
- Each submission shows in your email with all the form data
- The service is reliable and widely used
- You can upgrade for more submissions if needed

## Troubleshooting
- **No emails received?** Check your spam folder
- **Form not submitting?** Make sure the Form ID is correct
- **Need help?** Visit Formspree docs: https://formspree.io/help/

---

Once you complete the setup, all form submissions will automatically email to danielgyebi17@gmail.com!
