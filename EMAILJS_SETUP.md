# EmailJS Setup Guide for Codrex Contact Form

The contact form is now configured to use EmailJS (free - 200 emails/month).

## Setup Steps:

### 1. Create EmailJS Account
- Go to https://www.emailjs.com/
- Sign up for FREE account
- Verify your email

### 2. Add Email Service
- Go to **Email Services** in dashboard
- Click **Add New Service**
- Choose **Gmail** (since you're using codrex.tech@gmail.com)
- Connect your Gmail account
- Copy the **Service ID** (e.g., `service_abc1234`)

### 3. Create Email Template
- Go to **Email Templates**
- Click **Create New Template**
- Use this template structure:

**Subject:** New Contact from {{from_name}} - {{subject}}

**Body:**
```
You have a new contact form submission from your Codrex website:

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This email was sent from the Codrex contact form.
```

- Save and copy the **Template ID** (e.g., `template_xyz7890`)

### 4. Get Public Key
- Go to **Account** → **General**
- Copy your **Public Key** (e.g., `abcXYZ123456789`)

### 5. Update Contact.jsx
Open `src/components/Contact.jsx` and replace these lines (around line 33-35):

```javascript
const serviceId = 'YOUR_SERVICE_ID';      // Replace with your Service ID
const templateId = 'YOUR_TEMPLATE_ID';    // Replace with your Template ID
const publicKey = 'YOUR_PUBLIC_KEY';      // Replace with your Public Key
```

With your actual values:

```javascript
const serviceId = 'service_abc1234';      // Your actual Service ID
const templateId = 'template_xyz7890';    // Your actual Template ID
const publicKey = 'abcXYZ123456789';      // Your actual Public Key
```

### 6. Test It!
- Save the file
- Go to http://localhost:5173
- Scroll to Contact section
- Fill out the form and click Send
- Check your codrex.tech@gmail.com inbox!

## 📧 What Happens:
1. User fills out form on your website
2. EmailJS sends the data to your Gmail
3. You receive email at codrex.tech@gmail.com with all form details
4. User sees success message

## 🔒 Security Note:
The Public Key is safe to expose in frontend code - it's designed for client-side use.

## 💡 Free Tier Limits:
- 200 emails per month
- More than enough for a portfolio site
- Can upgrade if needed

---

**Current Status:** ✅ Installed and configured (waiting for your EmailJS credentials)
