# EmailJS Integration Setup Guide

## Current Configuration

Your GWS Electronics website has been successfully switched to **EmailJS** for form submissions. Here are the credentials and setup details:

### EmailJS Credentials (Already Configured)
- **Service ID**: `service_hjg23e8`
- **Template ID**: `template_5s6kp8k`
- **Public Key**: `RZf14MO16obWVRkvY`

### Email Recipients
All forms send to **2 email addresses**:
1. `gwselectronics@gmail.com` (Primary)
2. `danielgyebi17@gmail.com` (Secondary)

## What This Means

✅ **Homepage Contact Form** - Sends to both email addresses via EmailJS
✅ **Order Inquiry Form** - Sends to both email addresses via EmailJS
✅ **Contact Page Form** - Sends to both email addresses via EmailJS

## Important: Template Setup Required

You must create an email template in EmailJS with the following variable names to properly display the form data:

### Email Template Variables

```
{{to_email}} - Reserved for recipients (set in template dashboard)
{{form_type}} - Type of form (Contact Form or Order Inquiry)
{{name}} - Full name
{{email}} - Email address
{{phone}} - Phone number
{{product_category}} - Product category (Order form only)
{{product_name}} - Product name/details (Order form only)
{{budget}} - Budget/price range (Order form only)
{{special_requests}} - Special requests/requirements (Order form only)
{{subject}} - Subject line (Contact form only)
{{message}} - Main message content
```

### Setting Up Your EmailJS Template

1. Go to **https://www.emailjs.com/dashboard/**
2. Click on **"Email Templates"**
3. Click **Create New Template** (if you haven't already)
4. **Template ID should be**: `template_5s6kp8k`
5. Set up your email body using the variables above. Example:

```
Form Type: {{form_type}}

Name: {{name}}
Email: {{email}}
Phone: {{phone}}

{% if product_category != 'N/A' %}
Product Category: {{product_category}}
Product: {{product_name}}
Budget: {{budget}}
Special Requests: {{special_requests}}
{% endif %}

{% if subject %}
Subject: {{subject}}
{% endif %}

Message:
{{message}}
```

6. In the **"To Email"** field, enter: `gwselectronics@gmail.com, danielgyebi17@gmail.com`
7. Save the template

## How Forms Work Now

### Homepage Contact Form & Contact Page Form
- **Location**: Homepage and Contact page
- **Fields**: Name, Email, Message
- **Sends to**: Both recipients simultaneously

### Order Inquiry Form (Modal)
- **Location**: Appears when clicking "Contact for In-Person Order"
- **Auto-fills**: Product Category & Product Name
- **Fields**: Product details, Name, Email, Phone, Budget, Special Requests
- **Requires**: User agreement to disclaimer before submission
- **Sends to**: Both recipients simultaneously

## Testing Your Setup

1. **Test the Homepage Contact Form**
   - Fill out the form on the homepage
   - Submit and verify you receive an email at both addresses

2. **Test the Order Form**
   - Click on a product → "Contact for In-Person Order"
   - Fill out the order form
   - Check both email addresses for receipt

3. **Test the Contact Page**
   - Go to `/contact.html`
   - Fill out and submit the form
   - Verify emails arrive at both addresses

## Troubleshooting

### Forms Not Sending?
- Check browser console for JavaScript errors (F12 → Console tab)
- Verify EmailJS is initialized: `emailjs.init('RZf14MO16obWVRkvY')`
- Ensure your EmailJS account has an active email service connected

### Emails Going to Spam?
- Check your EmailJS email service authentication
- Verify sender domain reputation
- Add SPF/DKIM records for your email domain

### Template Variables Not Showing?
- Ensure template contains the exact variable names: `{{variable_name}}`
- Check that template ID matches: `template_5s6kp8k`
- Verify template is published

## File Changes Made

### Updated Files:
- `/public/index.html` - Added EmailJS CDN, updated form handlers
- `/public/contact.html` - Added EmailJS CDN, updated form handler
- `/public/js/homepage-contact.js` - Updated to use EmailJS instead of Formspree
- Removed all Formspree references

### No Action Needed:
- Forms automatically initialize EmailJS on page load
- No additional setup required in HTML

## Key Advantages of EmailJS

✅ Sends to multiple recipients
✅ Better template customization
✅ More reliable delivery
✅ No backend server required
✅ Easy to modify recipient list (just change the `to_email` template param)

## Need Help?

- EmailJS Documentation: https://www.emailjs.com/docs/
- Dashboard: https://www.emailjs.com/dashboard/
- Support: support@emailjs.com

---

**Last Updated**: April 13, 2026
**Configuration Status**: ✅ Active
