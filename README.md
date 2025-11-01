# 🌆 City Safari - AI Travel Companion

**City Safari** is a smart travel companion web application designed for the Google Chrome Built-in AI Challenge 2025. It helps users explore any city with AI-powered route guidance, translation, summaries, ticket information, and personalized recommendations - all running locally using Chrome's built-in Gemini Nano APIs.

![City Safari](https://img.shields.io/badge/AI-Powered-indigo?style=for-the-badge)
![Chrome](https://img.shields.io/badge/Chrome-Built--in--AI-green?style=for-the-badge)
![Firebase](https://img.shields.io/badge/Firebase-Integrated-orange?style=for-the-badge)

## ✨ Features

### 🎯 Core Features

- **📍 Smart Route Search**: Find the best routes to reach your destination using multiple transport options
- **🚌 Mixed Transport Modes**: Automatically suggests combinations of bus, metro, taxi, and walking
- **💰 Ticket Information**: Displays bus numbers, routes, ticket prices, and timings
- **🎫 Booking Integration**: "Book Ticket" buttons redirect to third-party booking sites (RedBus, IRCTC, Ola, etc.)
- **🍽️ AI Recommendations**: Suggests nearby restaurants, must-try foods, tourist spots, and hotels
- **🌐 Multi-language Support**: Google Translator integration for 9+ languages
- **🎤 Voice Search**: Voice input support for hands-free search
- **📊 Offline Mode**: Works offline or on poor connections using Chrome's local AI
- **🔐 User Authentication**: Secure signup/login with Firebase Authentication
- **💾 Data Persistence**: LocalStorage and IndexedDB for offline data storage

### 🤖 Chrome Built-in AI Integration

The app leverages multiple Chrome Built-in AI APIs:

- **💭 Prompt API** - Multimodal input for text, image, or voice queries
- **📄 Summarizer API** - Condenses complex transport info into readable summaries
- **🌐 Translator API** - Translates directions and content to user's preferred language
- **🔤 Proofreader API** - Ensures clean, grammatically correct descriptions
- **✏️ Writer API** - Generates engaging travel guides and recommendations
- **🖊️ Rewriter API** - Improves suggestions and provides alternative travel plans

## 🚀 Getting Started

### Prerequisites

- Google Chrome 121+ (with Built-in AI support)
- Node.js 16+ (optional, for local development)
- Firebase account for authentication
- Google Maps API key (optional)
- Gemini API key (for fallback AI functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/city-safari-google.git
   cd city-safari-google
   ```

2. **Configure Firebase**

   Open `auth/firebase-config.js` and replace the placeholder values:

   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_STORAGE_BUCKET",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

   Get your Firebase config from the [Firebase Console](https://console.firebase.google.com/).

3. **Configure Gemini API** (Optional - for fallback)

   Open `utils/chrome-ai.js` and replace:
   ```javascript
   this.apiKey = 'YOUR_GEMINI_API_KEY';
   ```

   Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

4. **Configure Google Maps** (Optional)

   Open `index.html` and replace:
   ```javascript
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&callback=initMap" async defer></script>
   ```

   Get your Maps API key from [Google Cloud Console](https://console.cloud.google.com/google/maps-apis).

5. **Set up Firebase Firestore**

   Create the following collections in Firestore:
   - `users` - User profiles and preferences

   Firestore Security Rules example:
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

### Running the Application

**Option 1: Simple HTTP Server**

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000

# Using VS Code Live Server extension
# Right-click on index.html and select "Open with Live Server"
```

**Option 2: VS Code Live Server**

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

Open your browser and navigate to `http://localhost:8000`

## 📁 Project Structure

```
city-safari/
├── index.html                  # Main landing page
├── app.js                      # Core application logic
├── styles.css                  # Custom CSS styles
├── manifest.json               # PWA manifest
├── README.md                   # This file
│
├── /auth/                      # Authentication
│   ├── signup.html            # Sign up page
│   ├── login.html             # Login page
│   ├── firebase-config.js     # Firebase initialization
│   └── auth-handler.js        # Auth event handlers
│
├── /components/                # Reusable components
│   ├── navbar.html            # Navigation bar
│   └── navLoader.js           # Navbar loader
│
├── /utils/                     # Utilities
│   └── chrome-ai.js           # Chrome AI wrapper
│
├── /db/                        # Database
│   └── offlineStorage.js      # IndexedDB utilities
│
└── /assets/                    # Static assets
    ├── /icons/                 # App icons
    └── /images/                # Images
```

## 🎨 Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS, Custom CSS animations
- **Icons**: Feather Icons
- **AI**: Chrome Built-in AI APIs, Gemini Nano, Gemini API (fallback)
- **Backend**: Firebase Authentication, Cloud Firestore
- **Storage**: LocalStorage, IndexedDB
- **Maps**: Google Maps JavaScript API
- **Voice**: Web Speech Recognition API
- **Geolocation**: HTML5 Geolocation API

## 🔧 Key Features Explained

### 1. Route Search

The app uses AI to understand natural language queries like:
- "Fastest way to Marina Beach"
- "Show me routes to the airport"
- "Best transport to shopping mall"

Results include:
- Multiple transport options with mix combinations
- Bus numbers and metro lines
- Ticket prices and timings
- Route summaries
- Direct booking links

### 2. AI Recommendations

Powered by Writer API, the app generates:
- **Must-Try Foods**: Local cuisine suggestions
- **Tourist Spots**: Popular attractions nearby
- **Hotels**: Accommodation options with ratings

### 3. Multi-language Support

Translator API provides:
- 9+ language options
- UI and content translation
- Preserved user preferences
- Offline translation capability

### 4. Voice Search

Web Speech Recognition enables:
- Hands-free searching
- Natural language queries
- Multi-language voice input
- Visual feedback

### 5. Offline Mode

IndexedDB and Chrome AI provide:
- Cached route data
- Offline AI processing
- Last session recovery
- Local search history

## 🧪 Testing

### Chrome Built-in AI APIs

To test Chrome AI features:
1. Use Chrome 121+ (Canary or Beta recommended)
2. Enable experimental AI features in `chrome://flags`
3. Look for "Built-in AI" flag and enable it

### Local Testing

```bash
# Test in Chrome with local development server
python -m http.server 8000

# Open Chrome DevTools to check console for errors
# Test authentication flow
# Test route search
# Test offline mode
```

## 📱 Progressive Web App (PWA)

City Safari is installable as a PWA:
- Add to Home Screen on mobile
- Standalone app mode
- Offline functionality
- App shortcuts
- Custom icons

## 🔐 Security

- Firebase Authentication for secure user management
- HTTPS required for production
- Firestore security rules
- No API keys in client-side code
- Secure token storage

## 🌍 Browser Support

- ✅ Chrome 121+ (with Built-in AI)
- ✅ Chrome 100+ (with fallback to Gemini API)
- ✅ Edge 100+
- ✅ Safari 14+ (partial support)
- ✅ Firefox 90+ (partial support)

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 👥 Authors

- **City Safari Team** - Initial work

## 🙏 Acknowledgments

- Google Chrome Built-in AI Challenge 2025
- Firebase team
- Tailwind CSS team
- Feather Icons
- All contributors

## 📞 Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/yourusername/city-safari-google/issues)
- Email: support@citysafari.app

## 🔮 Future Enhancements

- [ ] Real-time transit data integration
- [ ] AR navigation mode
- [ ] Social sharing features
- [ ] Trip planning and saving
- [ ] Group travel coordination
- [ ] Accessibility improvements
- [ ] Dark mode support
- [ ] Widget support
- [ ] Siri/Google Assistant integration

---

**Built with ❤️ for the Google Chrome Built-in AI Challenge 2025**

