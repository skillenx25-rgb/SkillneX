# 🔥 FIREBASE CONFIGURATION - COMPLETE SETUP GUIDE

## 🎯 **Step-by-Step Firebase Setup for Your Application**

### **Step 1: Create Firebase Project**

1. **Go to Firebase Console**
   - Visit [https://console.firebase.google.com/](https://console.firebase.google.com/)
   - Click "Create a project" or "Add project"

2. **Project Setup**
   - **Project name**: `nexora-career-launchpad` (or your preferred name)
   - **Google Analytics**: Enable (recommended)
   - **Analytics account**: Select or create new
   - Click "Create project"

### **Step 2: Add Web App to Firebase Project**

1. **Add Web App**
   - In your Firebase project dashboard
   - Click the web icon `</>` or "Add app" → "Web"
   - **App nickname**: `nexora-web-app`
   - **Firebase Hosting**: Enable (optional)
   - Click "Register app"

2. **Copy Configuration**
   - You'll see a config object like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC_your_real_api_key_here",
     authDomain: "nexora-career-launchpad.firebaseapp.com",
     projectId: "nexora-career-launchpad",
     storageBucket: "nexora-career-launchpad.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456",
     measurementId: "G-XXXXXXXXXX"
   };
   ```
   - **Copy this entire config** - you'll need it next

### **Step 3: Enable Firestore Database**

1. **Go to Firestore Database**
   - In Firebase Console, click "Firestore Database" in the left sidebar
   - Click "Create database"

2. **Database Setup**
   - **Security rules**: Start in test mode (for development)
   - **Location**: Choose closest to your users (e.g., us-central1)
   - Click "Done"

3. **Security Rules (Important)**
   - Go to "Rules" tab in Firestore
   - Replace the default rules with this:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Allow read/write access to all documents for now
       // In production, you should implement proper security rules
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```
   - Click "Publish"

### **Step 4: Update Your Environment Variables**

1. **Create/Update .env file**
   ```env
   # Firebase Configuration (REPLACE WITH YOUR REAL VALUES)
   VITE_FIREBASE_API_KEY=AIzaSyC_your_real_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=nexora-career-launchpad.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=nexora-career-launchpad
   VITE_FIREBASE_STORAGE_BUCKET=nexora-career-launchpad.appspot.com
   VITE_FIREBASE_MESSAGE_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
   VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

   # Admin Security
   VITE_ADMIN_PASSWORD=skillenx2025

   # EmailJS Configuration
   VITE_EMAILJS_SERVICE_ID=service_fso7dav
   VITE_EMAILJS_TEMPLATE_ID=template_uwlj2z6
   VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID=template_uwlj2z6
   VITE_EMAILJS_CANCELLATION_TEMPLATE_ID=template_isom66v
   VITE_EMAILJS_COMPLETION_TEMPLATE_ID=template_uwlj2z6
   VITE_EMAILJS_PUBLIC_KEY=w9JV0Tn1X2xghY9bx
   ```

2. **Replace the placeholder values** with your actual Firebase config values

### **Step 5: Test Firebase Connection**

1. **Restart your development server**
   ```bash
   npm run dev
   ```

2. **Test the connection**
   - Go to your admin dashboard
   - Try to confirm/cancel a booking
   - Check if the database warning is gone
   - Check Firebase Console → Firestore → Data to see if data is being saved

### **Step 6: Create Required Collections**

Your app will automatically create these collections when data is first saved:
- `mockInterviews` - For mock interview bookings
- `earlyAccess` - For early access form submissions
- `resumeSubmissions` - For resume help requests

### **Step 7: Verify Everything Works**

1. **Test Booking System**
   - Create a mock interview booking
   - Check if it appears in Firebase Console → Firestore → Data

2. **Test Admin Dashboard**
   - Login to admin dashboard
   - Try to confirm/cancel bookings
   - Check if changes persist after page refresh

3. **Test Forms**
   - Submit early access form
   - Submit resume submission form
   - Check if data appears in Firestore

---

## 🔧 **Troubleshooting Common Issues**

### **Issue 1: "Firebase not initialized"**
- **Solution**: Make sure your `.env` file has correct Firebase credentials
- **Check**: Restart your development server after updating `.env`

### **Issue 2: "Permission denied"**
- **Solution**: Check Firestore security rules
- **Fix**: Make sure rules allow read/write access

### **Issue 3: "Network error"**
- **Solution**: Check your internet connection
- **Fix**: Verify Firebase project is active

### **Issue 4: "Invalid API key"**
- **Solution**: Double-check your Firebase API key
- **Fix**: Copy the exact key from Firebase Console

---

## 🚀 **Production Security Rules (Advanced)**

For production, replace the test rules with proper security:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Mock interviews - allow read/write for authenticated users
    match /mockInterviews/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Early access - allow write for anyone, read for authenticated
    match /earlyAccess/{document} {
      allow write: if true;
      allow read: if request.auth != null;
    }
    
    // Resume submissions - allow write for anyone, read for authenticated
    match /resumeSubmissions/{document} {
      allow write: if true;
      allow read: if request.auth != null;
    }
  }
}
```

---

## ✅ **Expected Results After Setup**

### **Before Firebase Setup:**
- ❌ Database warnings appear
- ❌ Data not persistent (lost on refresh)
- ✅ UI works perfectly
- ✅ Email automation works

### **After Firebase Setup:**
- ✅ No database warnings
- ✅ Data persists across sessions
- ✅ Real-time data sync
- ✅ Full production functionality
- ✅ UI works perfectly
- ✅ Email automation works

---

## 🎯 **Quick Setup Checklist**

- [ ] Create Firebase project
- [ ] Add web app to project
- [ ] Enable Firestore database
- [ ] Set up security rules
- [ ] Update .env file with real credentials
- [ ] Restart development server
- [ ] Test booking system
- [ ] Test admin dashboard
- [ ] Verify data persistence

**Once completed, your application will have full database functionality!** 🚀
