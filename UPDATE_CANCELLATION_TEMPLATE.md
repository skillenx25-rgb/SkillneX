# 🔧 UPDATE CANCELLATION TEMPLATE ID

## ✅ **Template ID Received: `template_isom66v`**

### **📝 Update Your Environment Variables**

You need to update your `.env` file with the new cancellation template ID:

```env
# Update this line in your .env file:
VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_isom66v
```

### **🔧 Quick Update Commands**

**Option 1: Manual Update**
1. Open your `.env` file
2. Find the line: `VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_uwlj2z6`
3. Change it to: `VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_isom66v`
4. Save the file

**Option 2: Command Line (if you have access)**
```bash
# Windows PowerShell
(Get-Content .env) -replace 'VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=.*', 'VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_isom66v' | Set-Content .env

# Or manually edit the .env file
```

### **🧪 Test the New Template**

1. **Restart your development server** (if running):
   ```bash
   npm run dev
   ```

2. **Test cancellation email**:
   - Go to your admin dashboard
   - Find a booking
   - Click "Cancel" button
   - Check if the new template is used

### **📧 What Happens Now**

When you cancel a booking in the admin dashboard:
- ✅ **New template will be used** (`template_isom66v`)
- ✅ **Professional cancellation email** will be sent to customer
- ✅ **Custom content** with your branding and messaging
- ✅ **Proper template variables** will be populated

### **🎯 Template Variables Used**

Your cancellation email will use these variables:
- `{{name}}` - Customer's name
- `{{email}}` - Customer's email
- `{{booking_time}}` - Date and time of cancelled booking
- `{{booking_id}}` - Booking ID

### **✅ Verification Steps**

1. **Update .env file** with new template ID
2. **Restart application** to load new environment variables
3. **Test cancellation** in admin dashboard
4. **Check email** - should use your custom template
5. **Verify template variables** are populated correctly

---

## 🚀 **Ready to Go!**

Once you update the `.env` file with `template_isom66v`, your cancellation emails will use the custom template you created in EmailJS!

**Your cancellation email system is now fully customized and ready for production!** 🎉
