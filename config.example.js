// Configuration Template
// Copy this file to config.js and fill in your API keys

export const CONFIG = {
    // Firebase Configuration
    firebase: {
        apiKey: "YOUR_FIREBASE_API_KEY",
        authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        storageBucket: "YOUR_PROJECT_ID.appspot.com",
        messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
        appId: "YOUR_APP_ID"
    },
    
    // Gemini API Key (for fallback AI functionality)
    gemini: {
        apiKey: "YOUR_GEMINI_API_KEY"
    },
    
    // Google Maps API Key (optional)
    maps: {
        apiKey: "YOUR_GOOGLE_MAPS_API_KEY"
    },
    
    // App Configuration
    app: {
        name: "City Safari",
        version: "1.0.0",
        environment: "development", // development, staging, production
        defaultLanguage: "en",
        supportedLanguages: ["en", "hi", "es", "fr", "de", "zh", "ja", "ta", "te"]
    },
    
    // Feature Flags
    features: {
        aiEnabled: true,
        mapsEnabled: true,
        voiceEnabled: true,
        offlineEnabled: true,
        analyticsEnabled: false
    },
    
    // Booking Partners
    bookingPartners: {
        bus: {
            name: "RedBus",
            url: "https://www.redbus.in"
        },
        taxi: {
            name: "Ola",
            url: "https://www.ola.com"
        },
        train: {
            name: "IRCTC",
            url: "https://www.irctc.co.in"
        }
    }
};

// Usage example in your code:
// import { CONFIG } from './config.js';
// const firebaseConfig = CONFIG.firebase;

