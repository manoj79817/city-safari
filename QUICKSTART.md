# 🚀 Quick Start Guide

Get City Safari up and running in 5 minutes!

## ⚡ Fast Setup

### 1. Get Your API Keys

#### Firebase (Required)
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Go to Project Settings → General
4. Scroll to "Your apps" and click "Add app" → Web (</>)
5. Copy the config values
6. Update `auth/firebase-config.js`:

```javascript
const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcd1234"
};
```

#### Enable Firebase Authentication
1. In Firebase Console → Authentication → Get Started
2. Enable "Email/Password" sign-in method
3. Click "Save"

#### Setup Firestore Database
1. In Firebase Console → Firestore Database → Create database
2. Start in **test mode** (development only!)
3. Choose a location
4. Create these security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 2. Get Gemini API Key (Optional - for fallback)
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create API key
3. Update `utils/chrome-ai.js`:

```javascript
this.apiKey = 'your-gemini-api-key';
```

### 3. Get Google Maps API Key (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "Maps JavaScript API"
4. Create credentials → API Key
5. Restrict the key (recommended for production)
6. Update `index.html`:

```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_MAPS_API_KEY&callback=initMap" async defer></script>
```

### 4. Run the App

**Option A: Python HTTP Server**
```bash
python -m http.server 8000
```

**Option B: Node.js http-server**
```bash
npx http-server -p 8000
```

**Option C: VS Code Live Server**
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

Then open: **http://localhost:8000**

## 🧪 Testing

### Test Authentication
1. Click "Sign Up"
2. Create an account
3. You should be redirected to home page
4. Check Firebase Console → Authentication → Users (should see your user)

### Test Search
1. Type "fastest way to airport" in search bar
2. Click "Search" or press Enter
3. You should see route cards with prices and timings
4. Click "Book Ticket" to test booking links

### Test Voice Input
1. Click the microphone icon
2. Allow microphone access
3. Speak your query
4. Results should appear automatically

### Test Language Translation
1. Select a language from dropdown
2. Search for something
3. Content should translate (if Translator API is available)

### Test Offline Mode
1. Use Chrome DevTools → Network tab
2. Enable "Offline" checkbox
3. Search for something (should use cached data)
4. AI features should still work with Chrome Built-in AI

## 📱 Install as PWA

1. Open the app in Chrome
2. Look for "Install City Safari" prompt
3. Click "Install"
4. App will open in standalone window
5. Or: Chrome menu → "Install City Safari..."

## 🐛 Troubleshooting

### Firebase Error: "Firebase: Error (auth/operation-not-allowed)"
- Solution: Enable Email/Password authentication in Firebase Console

### Blank Page
- Solution: Open browser console (F12) and check for errors
- Make sure you're using a local server (not just opening the HTML file)

### CORS Errors
- Solution: Make sure you're running through a web server, not `file://` protocol

### Maps Not Loading
- Solution: Check Maps API key in index.html
- Verify API key restrictions in Google Cloud Console

### Voice Input Not Working
- Solution: Check browser permissions for microphone
- Chrome only (Edge also supported)

### AI Features Not Working
- Solution: Use Chrome 121+ (Canary/Beta)
- Enable Chrome Built-in AI in `chrome://flags`
- Or: Ensure Gemini API key is configured for fallback

### Authentication Not Working
- Solution: Check Firebase config values
- Verify Firestore rules
- Clear browser cache and localStorage

## 💡 Tips

1. **Development**: Use Firebase test mode for rapid development
2. **Production**: Set up proper Firestore security rules
3. **Performance**: Enable service worker for better offline support
4. **Testing**: Use Chrome DevTools to simulate network conditions
5. **API Limits**: Monitor Firebase and Gemini API usage

## 📚 Next Steps

- Read full [README.md](README.md) for detailed documentation
- Customize routes data in `app.js`
- Add more transport APIs
- Integrate real transit data
- Deploy to Firebase Hosting

## 🆘 Need Help?

- GitHub Issues: [Create an issue](https://github.com/yourusername/city-safari-google/issues)
- Documentation: See [README.md](README.md)
- Firebase Docs: https://firebase.google.com/docs
- Chrome AI Docs: https://developer.chrome.com/docs/ai/

---

**Happy Coding! 🎉**

