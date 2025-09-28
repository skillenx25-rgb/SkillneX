# 📧 CANCELLATION EMAIL SETUP SCRIPT

## 🎯 **Step-by-Step Guide to Set Up Custom Cancellation Email**

### **Step 1: Create EmailJS Template**

1. **Login to EmailJS Dashboard**
   - Go to [https://dashboard.emailjs.com/](https://dashboard.emailjs.com/)
   - Login with your EmailJS account

2. **Create New Template**
   - Click on "Email Templates" in the sidebar
   - Click "Create New Template"
   - Name it: `Mock Interview Cancellation`

3. **Template Configuration**
   - **Subject**: `Mock Interview Booking Cancelled - SkillenX`
   - **From Name**: `SkillenX Team`
   - **From Email**: `skillenx25@gmail.com`
   - **Reply To**: `skillenx25@gmail.com`

### **Step 2: Template Content**

Use this template content for your cancellation email:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mock Interview Cancellation</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    
    <!-- Header -->
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="margin: 0; font-size: 28px;">Mock Interview Cancelled</h1>
        <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">We're sorry to inform you about this change</p>
    </div>
    
    <!-- Main Content -->
    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
        
        <!-- Greeting -->
        <div style="margin-bottom: 25px;">
            <h2 style="color: #2c3e50; margin: 0 0 10px 0;">Dear {{name}},</h2>
            <p style="margin: 0; font-size: 16px;">We regret to inform you that your mock interview booking has been cancelled.</p>
        </div>
        
        <!-- Booking Details -->
        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #e74c3c;">
            <h3 style="color: #e74c3c; margin: 0 0 15px 0; font-size: 18px;">📅 Cancelled Booking Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 8px 0; font-weight: bold; color: #555; width: 120px;">Date & Time:</td>
                    <td style="padding: 8px 0; color: #333;">{{booking_time}}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold; color: #555;">Booking ID:</td>
                    <td style="padding: 8px 0; color: #333;">{{booking_id}}</td>
                </tr>
            </table>
        </div>
        
        <!-- Reason & Next Steps -->
        <div style="margin-bottom: 25px;">
            <h3 style="color: #2c3e50; margin: 0 0 15px 0; font-size: 18px;">Why was it cancelled?</h3>
            <p style="margin: 0 0 15px 0; color: #555;">Due to scheduling conflicts or other unforeseen circumstances, we had to cancel your mock interview session.</p>
            
            <h3 style="color: #2c3e50; margin: 0 0 15px 0; font-size: 18px;">What's next?</h3>
            <ul style="margin: 0; padding-left: 20px; color: #555;">
                <li>You can book a new slot at your convenience</li>
                <li>We'll prioritize your booking for the next available slot</li>
                <li>If you made a payment, it will be refunded within 3-5 business days</li>
            </ul>
        </div>
        
        <!-- Action Buttons -->
        <div style="text-align: center; margin: 30px 0;">
            <a href="https://your-website.com/book" style="background: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block; margin: 0 10px;">Book New Slot</a>
            <a href="https://your-website.com/contact" style="background: #95a5a6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block; margin: 0 10px;">Contact Support</a>
        </div>
        
        <!-- Apology & Support -->
        <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin-bottom: 25px;">
            <p style="margin: 0; color: #856404; font-weight: bold;">🙏 We sincerely apologize for any inconvenience caused.</p>
        </div>
        
        <!-- Contact Information -->
        <div style="border-top: 1px solid #ddd; padding-top: 20px; text-align: center; color: #666;">
            <p style="margin: 0 0 10px 0; font-size: 14px;">
                <strong>Need help?</strong> Contact us at 
                <a href="mailto:skillenx25@gmail.com" style="color: #3498db; text-decoration: none;">skillenx25@gmail.com</a>
            </p>
            <p style="margin: 0; font-size: 12px; color: #999;">
                This is an automated email. Please do not reply directly to this message.
            </p>
        </div>
        
    </div>
    
    <!-- Footer -->
    <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
        <p style="margin: 0;">© 2024 SkillenX. All rights reserved.</p>
        <p style="margin: 5px 0 0 0;">Building careers, one interview at a time.</p>
    </div>
    
</body>
</html>
```

### **Step 3: Template Variables**

Make sure your EmailJS template includes these variables:
- `{{name}}` - Customer's name
- `{{email}}` - Customer's email
- `{{booking_time}}` - Date and time of cancelled booking
- `{{booking_id}}` - Booking ID (optional)

### **Step 4: Get Template ID**

1. After creating the template, copy the **Template ID**
2. It will look like: `template_xxxxxxxxx`

### **Step 5: Update Environment Variables**

Update your `.env` file with the new template ID:

```env
# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=service_fso7dav
VITE_EMAILJS_TEMPLATE_ID=template_uwlj2z6
VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID=template_uwlj2z6
VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_YOUR_NEW_TEMPLATE_ID_HERE
VITE_EMAILJS_COMPLETION_TEMPLATE_ID=template_uwlj2z6
VITE_EMAILJS_PUBLIC_KEY=w9JV0Tn1X2xghY9bx
```

### **Step 6: Test the Template**

1. **Test in EmailJS Dashboard**
   - Go to your template
   - Click "Test" button
   - Fill in test data:
     - `name`: John Doe
     - `email`: john@example.com
     - `booking_time`: 12/25/2024 at 2:00 PM
     - `booking_id`: TEST123

2. **Test in Your Application**
   - Create a test booking
   - Cancel it in admin dashboard
   - Check if the new template is used

### **Step 7: Deploy Changes**

1. **Update Production Environment**
   - Add the new template ID to your production environment variables
   - Redeploy your application

2. **Verify in Production**
   - Test cancellation email in live environment
   - Confirm the new template is being used

---

## 🔧 **Quick Setup Commands**

If you want to quickly update the template ID in your code:

```bash
# Update the cancellation template ID
echo "VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_YOUR_NEW_ID" >> .env
```

---

## 📋 **Template Features**

The cancellation email template includes:
- ✅ Professional design with gradient header
- ✅ Clear cancellation message
- ✅ Booking details display
- ✅ Explanation of next steps
- ✅ Action buttons for rebooking
- ✅ Contact information
- ✅ Apology message
- ✅ Responsive design

---

## 🎯 **Next Steps**

1. **Create the template** in EmailJS dashboard
2. **Copy the template ID**
3. **Update your environment variables**
4. **Test the template**
5. **Deploy to production**

**Your cancellation emails will now have a professional, branded look that matches your business!** 🚀
