# Firebase Setup Instructions

## Prerequisites
1. A Google account
2. Node.js installed on your development machine

## Step-by-Step Setup

### 1. Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select an existing project
3. Enter a project name (e.g., "frost-realm")
4. Accept the terms and conditions
5. Choose whether to enable Google Analytics (optional)
6. Click "Create project"

### 2. Register Your Web App
1. In your Firebase project, click the gear icon (Project settings)
2. Scroll down to "Your apps" section
3. Click the "</>" icon to add a web app
4. Enter an app nickname (e.g., "frost-realm-web")
5. Optionally, check "Also set up Firebase Hosting"
6. Click "Register app"
7. Copy the Firebase configuration object (firebaseConfig)

### 3. Update Your Configuration
1. Open `src/firebase.js` in your project
2. Replace the placeholder values in the `firebaseConfig` object with your actual credentials:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_ACTUAL_API_KEY",
     authDomain: "your-project-id.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project-id.appspot.com",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID",
     measurementId: "YOUR_MEASUREMENT_ID" // Optional
   };
   ```

### 4. Enable Authentication Providers
1. In Firebase Console, click "Authentication" in the left sidebar
2. Click "Get started"
3. Click "Sign-in method" tab
4. Enable the following providers:
   - Email/Password
   - Google
5. For Google provider, you may need to configure the project's support email

### 5. Set Up Firestore Database (for user data storage)
1. In Firebase Console, click "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" (for development) or "Start in production mode"
4. Click "Next"
5. Choose a location for your Cloud Firestore database
6. Click "Done"

### 6. Configure Firestore Security Rules
1. In Firebase Console, go to "Firestore Database"
2. Click "Rules" tab
3. Replace the default rules with the following:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```
4. Click "Publish"

### 7. Test Your Setup
1. Save all changes to your files
2. Run your application: `npm run dev`
3. Try signing up with email/password or Google sign-in
4. Check the browser console for any errors
5. Verify user data is being stored in Firestore

## Troubleshooting

### Common Issues:
1. **API Key Not Valid**: Double-check that you've copied the correct API key from Firebase Console
2. **Authentication Provider Not Enabled**: Make sure you've enabled the appropriate sign-in methods in Firebase Console
3. **CORS Issues**: Ensure your domain is added to the authorized domains list for Google sign-in
4. **Firestore Permissions**: Check that your security rules allow read/write access for authenticated users

### Debugging Tips:
1. Check the browser's developer console for detailed error messages
2. Verify your Firebase configuration matches exactly what's shown in Firebase Console
3. Ensure you're using the correct project credentials
4. Check that all required Firebase services are enabled

## Additional Resources
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Cloud Firestore](https://firebase.google.com/docs/firestore)