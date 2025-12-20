# Firebase Authentication Setup Guide

This guide will help you resolve the "auth/configuration-not-found" error by properly configuring Firebase Authentication providers.

## Error Explanation

The "auth/configuration-not-found" error occurs when:
1. An authentication provider (Google, Email/Password, etc.) is not enabled in the Firebase Console
2. The provider is enabled but not properly configured
3. The OAuth redirect domains are not properly set up

## Step-by-Step Setup Instructions

### 1. Enable Authentication Providers

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Select your project ("frosttrealm")
3. Navigate to "Authentication" > "Sign-in method" tab
4. Enable the following providers:
   - **Email/Password**
     - Click on "Email/Password" provider
     - Toggle "Enable" to ON
     - Save

   - **Google**
     - Click on "Google" provider
     - Toggle "Enable" to ON
     - Enter your project's support email
     - Save

### 2. Configure OAuth Redirect Domains

1. In the Firebase Console, go to "Authentication" > "Settings" tab
2. In the "Authorized domains" section, ensure your domain is listed:
   - For local development: `localhost`
   - For production: your actual domain (e.g., `yourdomain.com`)

### 3. Verify Firebase Configuration

Ensure your `src/firebase.js` file has the correct configuration:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBe2MPdkXD3KYOkViJd-r9xgn5idt1Mev0",
  authDomain: "frosttrealm.firebaseapp.com",
  projectId: "frosttrealm",
  storageBucket: "frosttrealm.firebasestorage.app",
  messagingSenderId: "291391314338",
  appId: "1:291391314338:web:9136e1b7b75758de863afb",
  measurementId: "G-J7DPKL5Y6F"
};
```

### 4. Test Authentication

After completing the above steps:
1. Restart your development server: `npm run dev`
2. Try signing in with Google or email/password
3. The error should be resolved

## Troubleshooting Tips

### If the Error Persists:

1. **Check Browser Console**: Look for detailed error messages in the browser's developer console
2. **Verify Project ID**: Ensure the projectId in your config matches your Firebase project
3. **Check Network Requests**: Use browser dev tools to see if authentication requests are being made
4. **Clear Browser Cache**: Sometimes cached data can cause issues

### Common Mistakes:

1. Forgetting to save provider settings in Firebase Console
2. Not adding localhost to authorized domains during development
3. Using incorrect API keys or configuration values
4. Not enabling the specific authentication providers you're trying to use

## Additional Resources

- [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Authentication Providers Setup](https://firebase.google.com/docs/auth/web/start)

## Support

If you continue to experience issues after following this guide, please:
1. Double-check all configuration values
2. Ensure you have proper network connectivity
3. Contact your Firebase project administrator to verify permissions