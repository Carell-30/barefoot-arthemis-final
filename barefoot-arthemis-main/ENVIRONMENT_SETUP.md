# Environment Variables Setup Guide

## Why Environment Variables?

Environment variables are essential for:
- **Security**: Keep API keys and secrets out of your code
- **Flexibility**: Different configs for development/staging/production
- **Team Collaboration**: Each developer can have their own Firebase project
- **Version Control**: Prevent accidentally committing sensitive data

## Setup Instructions

### Step 1: Create Your Environment File

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and replace the placeholder values with your actual Firebase configuration

### Step 2: Get Your Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the gear icon ⚙️ next to "Project Overview"
4. Go to "Project settings"
5. Scroll down to "Your apps" section
6. Click on your web app (or create one if you haven't)
7. Copy the configuration values to your `.env` file

### Step 3: Update Firebase Initialization

The `firebase.js` file is already configured to use environment variables. Make sure you have the following in your `.env`:

```
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### Step 4: Restart Your Development Server

After creating/updating `.env`, restart Expo:

```bash
# Stop the current server (Ctrl+C)
# Clear cache and restart
npx expo start -c
```

## Environment Variables Naming Convention

In Expo, environment variables must be prefixed with `EXPO_PUBLIC_` to be accessible in your app:
- ✅ `EXPO_PUBLIC_FIREBASE_API_KEY` - Accessible
- ❌ `FIREBASE_API_KEY` - Not accessible

## Security Best Practices

### ✅ DO:
- Add `.env` to `.gitignore` (already done)
- Use `.env.example` for documentation (already created)
- Use different Firebase projects for dev/staging/prod
- Rotate API keys if they're exposed
- Enable Firebase security rules

### ❌ DON'T:
- Commit `.env` to Git
- Share your `.env` file publicly
- Hardcode secrets in code
- Use production keys in development

## Multiple Environments

Create separate env files for different environments:

```bash
.env.development  # Local development
.env.staging      # Staging server
.env.production   # Production app
```

Load the appropriate file based on your environment:

```bash
# Development
npx expo start

# Production build
npx expo build --release-channel production
```

## Troubleshooting

### Variables Not Loading?

1. Restart Expo with cache clear: `npx expo start -c`
2. Check variable names have `EXPO_PUBLIC_` prefix
3. Verify `.env` is in the root directory
4. Check for syntax errors in `.env` (no quotes needed)

### Firebase Connection Error?

1. Verify all Firebase config values are correct
2. Check Firebase project is active in console
3. Ensure Firebase services (Auth, Firestore, Storage) are enabled
4. Verify API key restrictions in Google Cloud Console

## Next Steps

After setting up environment variables:

1. ✅ Test the app to ensure Firebase connection works
2. ✅ Update admin email in `.env` for admin access
3. ✅ Configure Firebase security rules
4. ✅ Set up production Firebase project
5. ✅ Document your deployment process
