// City Safari - Main Application Logic

import { auth, getCurrentUser, signOutUser, updateUserPreferences } from './auth/firebase-config.js';
import { loadNavbar } from './components/navLoader.js';
import { saveToOfflineStorage, loadFromOfflineStorage } from './db/offlineStorage.js';
import { ChromeAI } from './utils/chrome-ai.js';

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    // Load navbar
    await loadNavbar();
    feather.replace();

    // Initialize Chrome AI
    const chromeAI = new ChromeAI();

    // Initialize UI
    initializeUI(chromeAI);

    // Initialize Maps
    window.initMap = () => initializeMap();
});

// Initialize UI components
function initializeUI(chromeAI) {
    const searchBtn = document.getElementById('search-btn');
    const departureInput = document.getElementById('departure-input');
    const arrivalInput = document.getElementById('arrival-input');
    const departureVoiceBtn = document.getElementById('departure-voice-btn');
    const arrivalVoiceBtn = document.getElementById('arrival-voice-btn');
    const swapBtn = document.getElementById('swap-btn');
    const languageSelect = document.getElementById('language-select');
    const logoutBtn = document.getElementById('logout-btn');

    // Search functionality
    searchBtn.addEventListener('click', () => {
        const departure = departureInput.value.trim();
        const arrival = arrivalInput.value.trim();
        if (departure && arrival) {
            handleSearch(departure, arrival, chromeAI);
        } else {
            showError('Please enter both departure and arrival locations.');
        }
    });

    // Enter key on arrival input
    arrivalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const departure = departureInput.value.trim();
            const arrival = arrivalInput.value.trim();
            if (departure && arrival) {
                handleSearch(departure, arrival, chromeAI);
            }
        }
    });

    // Enter key on departure input
    departureInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            arrivalInput.focus();
        }
    });

    // Swap departure and arrival
    swapBtn.addEventListener('click', () => {
        const departure = departureInput.value;
        const arrival = arrivalInput.value;
        departureInput.value = arrival;
        arrivalInput.value = departure;
    });

    // Voice input for departure
    departureVoiceBtn.addEventListener('click', () => handleVoiceInput(departureInput, chromeAI));

    // Voice input for arrival
    arrivalVoiceBtn.addEventListener('click', () => handleVoiceInput(arrivalInput, chromeAI));

    // Language change
    languageSelect.addEventListener('change', () => handleLanguageChange(languageSelect.value, chromeAI));

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            const result = await signOutUser();
            if (result.success) {
                window.location.href = 'index.html';
            }
        });
    }

    // Auto-detect location
    detectLocation();

    // Load saved preferences
    loadUserPreferences();
}

// Handle search
async function handleSearch(departure, arrival, chromeAI) {
    if (!departure.trim() || !arrival.trim()) {
        showError('Please enter both departure and arrival locations.');
        return;
    }

    const query = `${departure} to ${arrival}`;
    showAIStatus(`Finding routes from ${departure} to ${arrival}...`);

    try {
        // Process the query using AI with timeout
        let processedQuery;
        try {
            processedQuery = await Promise.race([
                chromeAI.processPrompt(query),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('AI timeout')), 5000)
                )
            ]);
        } catch (aiError) {
            console.warn('AI processing skipped:', aiError);
            processedQuery = query; // Use original query if AI fails
        }
        
        // Search routes with departure and arrival
        const routes = await searchRoutes(departure, arrival, chromeAI);
        
        // Display routes
        displayRoutes(routes, chromeAI, departure, arrival);
        
        // Generate recommendations (non-blocking)
        generateRecommendations(routes, chromeAI)
            .then(recommendations => {
                displayRecommendations(recommendations, chromeAI);
            })
            .catch(err => {
                console.error('Recommendations error:', err);
                // Don't block UI if recommendations fail
            });
        
        // Show map
        showMap(routes);
        
        // Save search history
        saveSearchHistory(query, routes);
        
    } catch (error) {
        console.error('Search error:', error);
        showError('Unable to process your request. Please try again.');
    } finally {
        // Always hide status
        hideAIStatus();
    }
}

// Search routes (mock implementation)
async function searchRoutes(departure, arrival, chromeAI) {
    // Simulate API call delay (shorter for better UX)
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock route data for Potheri to Chennai Park
    const mockRoutes = [
        {
            id: 1,
            mode: 'bus-metro',
            busNumber: '27A',
            metroLine: 'Blue Line',
            duration: '1 hr 20 min',
            cost: '₹65',
            stops: [departure, 'Kelambakkam', 'Tambaram', 'Central Station', arrival],
            summary: `Take bus 27A from ${departure} to Tambaram. Then board the Blue Line metro to reach ${arrival}.`,
            busTiming: 'Every 15 minutes',
            metroTiming: 'Every 5 minutes',
            bookingUrl: 'https://www.redbus.in'
        },
        {
            id: 2,
            mode: 'taxi',
            duration: '45 min',
            cost: '₹350',
            stops: [departure, arrival],
            summary: `Direct taxi ride from ${departure} to ${arrival}. Fastest and most convenient option.`,
            bookingUrl: 'https://www.ola.com'
        },
        {
            id: 3,
            mode: 'bus',
            busNumber: '599',
            duration: '1 hr 45 min',
            cost: '₹35',
            stops: [departure, 'Kelambakkam', 'OMR', 'Tambaram', 'Guindy', arrival],
            summary: `Direct bus 599 from ${departure} to ${arrival}. Most economical option with multiple stops.`,
            busTiming: 'Every 30 minutes',
            bookingUrl: 'https://www.redbus.in'
        },
        {
            id: 4,
            mode: 'walk-bus',
            busNumber: '12B',
            duration: '2 hr 10 min',
            cost: '₹25',
            stops: [departure, 'Walk 15 min', 'Bus Stop', 'Kelambakkam', 'Tambaram', arrival],
            summary: `Walk 15 minutes to the nearest bus stop from ${departure}, then take bus 12B to ${arrival}.`,
            busTiming: 'Every 20 minutes',
            bookingUrl: 'https://www.redbus.in'
        }
    ];

    // Use AI to improve summaries (with error handling)
    const improvedRoutes = await Promise.all(
        mockRoutes.map(async (route) => {
            let finalSummary = route.summary;
            
            try {
                // First proofread, then summarize (with timeouts)
                const proofreadSummary = await Promise.race([
                    chromeAI.proofread(route.summary),
                    new Promise(resolve => setTimeout(() => resolve(route.summary), 2000))
                ]);
                
                const condensedSummary = await Promise.race([
                    chromeAI.summarize(proofreadSummary),
                    new Promise(resolve => setTimeout(() => resolve(proofreadSummary), 2000))
                ]);
                
                finalSummary = condensedSummary || proofreadSummary || route.summary;
            } catch (error) {
                console.warn('AI summary processing skipped:', error);
                // Keep original summary if AI fails
            }
            
            return {
                ...route,
                summary: finalSummary
            };
        })
    );

    return improvedRoutes;
}

// Display routes
function displayRoutes(routes, chromeAI, departure, arrival) {
    const container = document.getElementById('routes-container');
    container.innerHTML = '';

    const routesHTML = `
        <div class="mb-6">
            <h2 class="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <i data-feather="route"></i>
                Available Routes
            </h2>
            <p class="text-gray-600 mb-4 flex items-center gap-2">
                <i data-feather="map-pin" class="w-4 h-4 text-red-600"></i>
                <span class="font-semibold">${departure}</span>
                <i data-feather="arrow-right" class="w-4 h-4 mx-2"></i>
                <i data-feather="navigation" class="w-4 h-4 text-green-600"></i>
                <span class="font-semibold">${arrival}</span>
            </p>
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                ${routes.map(route => createRouteCard(route)).join('')}
            </div>
        </div>
    `;

    container.innerHTML = routesHTML;
    feather.replace();
}

// Create route card
function createRouteCard(route) {
    const modeBadges = route.mode.split('-').map(mode => 
        `<span class="badge badge-${mode}">${mode.charAt(0).toUpperCase() + mode.slice(1)}</span>`
    ).join(' ');

    return `
        <div class="route-card bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all fade-in">
            <div class="flex items-start justify-between mb-4">
                <div class="flex flex-wrap gap-2">
                    ${modeBadges}
                </div>
                <div class="text-right">
                    <div class="text-2xl font-bold text-indigo-600">${route.cost}</div>
                    <div class="text-sm text-gray-500">Total Cost</div>
                </div>
            </div>
            
            <div class="mb-4">
                <div class="flex items-center gap-2 text-gray-700 mb-2">
                    <i data-feather="clock" class="w-4 h-4"></i>
                    <span class="font-semibold">${route.duration}</span>
                </div>
                ${route.busNumber ? `
                    <div class="flex items-center gap-2 text-gray-700 mb-2">
                        <i data-feather="navigation" class="w-4 h-4"></i>
                        <span>Bus: ${route.busNumber}</span>
                    </div>
                ` : ''}
                ${route.metroLine ? `
                    <div class="flex items-center gap-2 text-gray-700 mb-2">
                        <i data-feather="layout" class="w-4 h-4"></i>
                        <span>${route.metroLine}</span>
                    </div>
                ` : ''}
                ${route.busTiming ? `
                    <div class="text-sm text-gray-500 mb-2">
                        <i data-feather="calendar" class="w-4 h-4 inline"></i> ${route.busTiming}
                    </div>
                ` : ''}
            </div>
            
            <p class="text-gray-700 mb-4 text-sm">${route.summary}</p>
            
            <button 
                onclick="window.open('${route.bookingUrl}', '_blank')" 
                class="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
                <i data-feather="credit-card"></i>
                Book Ticket
            </button>
        </div>
    `;
}

// Generate recommendations
async function generateRecommendations(routes, chromeAI) {
    const context = `User is traveling to a destination via ${routes[0].mode}`;
    
    const [restaurants, tourist, hotels] = await Promise.all([
        chromeAI.generateRecommendations(context, 'restaurant'),
        chromeAI.generateRecommendations(context, 'tourist'),
        chromeAI.generateRecommendations(context, 'hotel')
    ]);

    return { restaurants, tourist, hotels };
}

// Display recommendations
function displayRecommendations(recommendations, chromeAI) {
    const container = document.getElementById('recommendations-container');
    
    const recommendationsHTML = `
        <div class="mb-6">
            <h2 class="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i data-feather="map"></i>
                Discover More
            </h2>
            
            <div class="grid md:grid-cols-3 gap-6">
                ${createRecommendationSection('Must-Try Foods', recommendations.restaurants, '🍜')}
                ${createRecommendationSection('Tourist Spots', recommendations.tourist, '🏛️')}
                ${createRecommendationSection('Hotels', recommendations.hotels, '🏨')}
            </div>
        </div>
    `;

    container.innerHTML = recommendationsHTML;
    feather.replace();
}

// Create recommendation section
function createRecommendationSection(title, items, emoji) {
    return `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                ${emoji} ${title}
            </h3>
            <div class="space-y-4">
                ${items.slice(0, 3).map(item => `
                    <div class="recommendation-card border-l-4 border-indigo-500 pl-4 pb-4">
                        <div class="flex items-start justify-between">
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-900">${item.name}</h4>
                                <p class="text-sm text-gray-600 mt-1">${item.description}</p>
                                <div class="flex items-center gap-3 mt-2 text-xs text-gray-500">
                                    <span class="flex items-center gap-1">
                                        <i data-feather="map-pin" class="w-3 h-3"></i>
                                        ${item.location}
                                    </span>
                                    ${item.rating ? `
                                        <span class="flex items-center gap-1">
                                            <i data-feather="star" class="w-3 h-3 fill-yellow-400 text-yellow-400"></i>
                                            ${item.rating}
                                        </span>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Voice input
async function handleVoiceInput(targetInput, chromeAI) {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        showError('Voice input not supported in your browser');
        return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    // Find the voice button that was clicked
    const voiceBtn = targetInput.nextElementSibling;
    if (voiceBtn) {
        voiceBtn.classList.add('voice-active');
    }

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        targetInput.value = transcript;
        
        if (voiceBtn) {
            voiceBtn.classList.remove('voice-active');
        }
        
        // Auto-search if both fields are filled
        const departureInput = document.getElementById('departure-input');
        const arrivalInput = document.getElementById('arrival-input');
        const departure = departureInput.value.trim();
        const arrival = arrivalInput.value.trim();
        
        if (departure && arrival) {
            handleSearch(departure, arrival, chromeAI);
        }
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (voiceBtn) {
            voiceBtn.classList.remove('voice-active');
        }
        showError('Voice recognition failed. Please try again.');
    };

    recognition.start();
}

// Language change
async function handleLanguageChange(language, chromeAI) {
    const user = getCurrentUser();
    if (user) {
        await updateUserPreferences(user.uid, { preferredLanguage: language });
    }
    
    // Translate UI text elements
    console.log('Language changed to:', language);
    
    // Get all translatable text elements
    const translatableElements = document.querySelectorAll('[data-translate]');
    
    for (const element of translatableElements) {
        const originalText = element.textContent.trim();
        if (originalText && language !== 'en') {
            try {
                const translatedText = await chromeAI.translate(originalText, language);
                element.textContent = translatedText;
            } catch (error) {
                console.error('Translation error:', error);
            }
        }
    }
}

// Detect location
function detectLocation() {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const statusDiv = document.getElementById('location-status');
                statusDiv.innerHTML = `
                    <span class="text-green-600 flex items-center gap-2">
                        <i data-feather="check-circle"></i>
                        Location detected
                    </span>
                `;
                feather.replace();
                
                // Store location
                const location = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    timestamp: Date.now()
                };
                localStorage.setItem('userLocation', JSON.stringify(location));
            },
            (error) => {
                console.error('Location error:', error);
                document.getElementById('location-status').innerHTML = `
                    <span class="text-yellow-600 flex items-center gap-2">
                        <i data-feather="alert-circle"></i>
                        Please enable location access
                    </span>
                `;
                feather.replace();
            }
        );
    }
}

// Initialize map
function initializeMap() {
    const location = JSON.parse(localStorage.getItem('userLocation') || 'null');
    if (!location) return;

    const map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: location.lat, lng: location.lng },
        zoom: 14
    });

    new google.maps.Marker({
        position: { lat: location.lat, lng: location.lng },
        map: map,
        title: 'Your Location'
    });
}

// Show map
function showMap(routes) {
    const container = document.getElementById('map-container');
    container.classList.remove('hidden');
    // Reinitialize map with routes if needed
}

// Utility functions
function showAIStatus(message) {
    const statusDiv = document.getElementById('ai-status');
    if (statusDiv) {
        const pElement = statusDiv.querySelector('p');
        if (pElement) {
            pElement.textContent = message;
        }
        statusDiv.classList.remove('hidden');
    }
}

function hideAIStatus() {
    const statusDiv = document.getElementById('ai-status');
    if (statusDiv) {
        statusDiv.classList.add('hidden');
    }
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'bg-red-50 border-l-4 border-red-500 p-4 rounded mb-6 max-w-2xl mx-auto';
    errorDiv.innerHTML = `
        <div class="flex items-center">
            <i data-feather="alert-circle" class="text-red-600 mr-3"></i>
            <p class="text-red-800">${message}</p>
        </div>
    `;
    document.getElementById('routes-container').before(errorDiv);
    feather.replace();
    
    setTimeout(() => errorDiv.remove(), 5000);
}

function loadUserPreferences() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    if (userData.preferredLanguage) {
        document.getElementById('language-select').value = userData.preferredLanguage;
    }
}

function saveSearchHistory(query, routes) {
    const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    history.unshift({ query, routes, timestamp: Date.now() });
    if (history.length > 10) history.pop();
    localStorage.setItem('searchHistory', JSON.stringify(history));
}


