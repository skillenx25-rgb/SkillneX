@echo off
echo 🔥 FIREBASE QUICK SETUP SCRIPT
echo ================================
echo.
echo This script will help you set up Firebase for your application.
echo.
echo STEP 1: Create Firebase Project
echo --------------------------------
echo 1. Go to https://console.firebase.google.com/
echo 2. Click "Create a project" or "Add project"
echo 3. Name it: nexora-career-launchpad
echo 4. Enable Google Analytics (recommended)
echo 5. Click "Create project"
echo.
echo STEP 2: Add Web App
echo -------------------
echo 1. Click the web icon </> or "Add app" → "Web"
echo 2. App nickname: nexora-web-app
echo 3. Enable Firebase Hosting (optional)
echo 4. Click "Register app"
echo 5. COPY the firebaseConfig object that appears
echo.
echo STEP 3: Enable Firestore
echo ------------------------
echo 1. Click "Firestore Database" in left sidebar
echo 2. Click "Create database"
echo 3. Choose "Start in test mode"
echo 4. Select location (us-central1 recommended)
echo 5. Click "Done"
echo.
echo STEP 4: Update Environment Variables
echo ------------------------------------
echo 1. Open your .env file
echo 2. Replace the placeholder Firebase values with your real config
echo 3. Save the file
echo.
echo STEP 5: Test
echo ------------
echo 1. Restart your development server: npm run dev
echo 2. Test booking system
echo 3. Check admin dashboard
echo 4. Verify data appears in Firebase Console
echo.
echo ✅ Setup complete! Your app will now have full database functionality.
echo.
pause
