# 🚀 Deployment Guide

## City Safari - Deployment Instructions

This guide will help you deploy City Safari to various hosting platforms.

---

## 📋 Pre-Deployment Checklist

- [ ] Firebase project created and configured
- [ ] Firestore database set up with security rules
- [ ] Firebase Authentication enabled (Email/Password)
- [ ] API keys obtained (Firebase, Gemini, Google Maps)
- [ ] Configuration files updated with real API keys
- [ ] Tested locally with local server
- [ ] Browser testing completed
- [ ] All features verified working

---

## 🌐 Deployment Options

### Option 1: Firebase Hosting (Recommended)

Firebase Hosting is the best choice for this project since we're already using Firebase.

#### Setup

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project**
   ```bash
   firebase init hosting
   ```
   
   Select:
   - Your Firebase project
   - Public directory: `.` (root)
   - Configure as single-page app: **No** (we have multiple HTML files)
   - Set up automatic builds: **No**

4. **Create firebase.json** (if not created)
   ```json
   {
     "hosting": {
       "public": ".",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**"
       ],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ],
       "headers": [
         {
           "source": "**/*.@(jpg|jpeg|gif|png|svg|webp)",
           "headers": [
             {
               "key": "Cache-Control",
               "value": "max-age=31536000"
             }
           ]
         }
       ]
     }
   }
   ```

5. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

6. **Your app is live!**
   Visit: `https://YOUR-PROJECT-ID.web.app`

#### Custom Domain

1. Go to Firebase Console → Hosting → Add custom domain
2. Follow DNS configuration instructions
3. Wait for SSL certificate (automatic)

---

### Option 2: Netlify

Great for quick deployments with GitHub integration.

#### Setup

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: `.`
   - Click "Deploy site"

3. **Environment Variables** (optional)
   - Go to Site settings → Environment variables
   - Add any sensitive keys here

4. **Your app is live!**
   Visit: `https://YOUR-SITE-NAME.netlify.app`

#### Custom Domain

1. Go to Domain settings → Add custom domain
2. Configure DNS
3. SSL certificate is automatic

---

### Option 3: Vercel

Perfect for modern web apps with edge functions.

#### Setup

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts**
   - Link to existing project or create new
   - Select settings

4. **Production deploy**
   ```bash
   vercel --prod
   ```

5. **Your app is live!**
   Visit: `https://YOUR-PROJECT.vercel.app`

---

### Option 4: GitHub Pages

Free hosting for static sites.

#### Setup

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: `main`
   - Folder: `/ (root)`

3. **Your app is live!**
   Visit: `https://YOUR-USERNAME.github.io/city-safari-google`

---

### Option 5: Custom Server (Nginx/Apache)

For full control over deployment.

#### Nginx Configuration

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    root /var/www/city-safari;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
}
```

#### Apache Configuration (.htaccess)

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
</IfModule>
```

---

## 🔒 Security Considerations

### Production Checklist

1. **Firestore Security Rules**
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

2. **HTTPS Required**
   - Firebase Hosting: Automatic
   - Netlify: Automatic
   - Custom server: Configure SSL certificate

3. **API Keys**
   - Never commit API keys to Git
   - Use environment variables
   - Restrict API keys in provider consoles

4. **CORS Configuration**
   - Configure allowed origins in Firebase/API settings
   - Test cross-origin requests

5. **Content Security Policy**
   Add to HTML `<head>`:
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'; 
                  script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com https://unpkg.com https://www.gstatic.com https://maps.googleapis.com https://generativelanguage.googleapis.com;
                  style-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com https://fonts.googleapis.com;
                  font-src 'self' https://fonts.gstatic.com;
                  img-src 'self' data: https:;
                  connect-src 'self' https://*.googleapis.com https://*.firebaseio.com;">
   ```

---

## 🌍 Environment Variables

Create environment-specific configurations:

### Development
```javascript
const config = {
    environment: 'development',
    apiUrl: 'http://localhost:8000',
    debug: true
};
```

### Production
```javascript
const config = {
    environment: 'production',
    apiUrl: 'https://yourdomain.com',
    debug: false
};
```

---

## 📊 Monitoring & Analytics

### Firebase Analytics

1. Enable in Firebase Console
2. Add to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

### Error Tracking

Consider adding Sentry or Firebase Crashlytics for production error tracking.

---

## 🚀 Performance Optimization

### Before Deploying

1. **Minify Assets**
   ```bash
   # HTML
   npm install -g html-minifier
   html-minifier --remove-comments --collapse-whitespace index.html > index.min.html
   
   # CSS
   npm install -g cssnano
   cssnano styles.css styles.min.css
   
   # JavaScript
   npm install -g terser
   terser app.js -o app.min.js
   ```

2. **Image Optimization**
   - Use WebP format
   - Compress images
   - Use lazy loading
   - Add responsive images

3. **Caching Strategy**
   - Set appropriate cache headers
   - Use service worker for offline
   - Configure CDN caching

---

## 🔄 Continuous Deployment

### GitHub Actions (Firebase)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install -g firebase-tools
      - run: firebase deploy --only hosting --token ${{ secrets.FIREBASE_TOKEN }}
```

Add `FIREBASE_TOKEN` to GitHub Secrets.

---

## 📝 Post-Deployment

### Testing

1. ✅ Test authentication flow
2. ✅ Verify all API integrations
3. ✅ Check mobile responsiveness
4. ✅ Test offline functionality
5. ✅ Validate PWA installation
6. ✅ Check performance metrics
7. ✅ Verify security headers

### Monitoring

1. Set up uptime monitoring
2. Configure error alerts
3. Monitor API usage
4. Track user analytics
5. Review performance metrics

---

## 🐛 Troubleshooting

### Common Issues

**Blank page after deployment**
- Check browser console for errors
- Verify API keys are configured
- Check Firebase rules

**Authentication not working**
- Verify Firebase configuration
- Check allowed domains in Firebase Console
- Clear browser cache

**Maps not loading**
- Verify Maps API key
- Check API restrictions
- Verify billing is enabled

**CORS errors**
- Configure allowed origins in Firebase
- Check API settings

---

## 📞 Support

For deployment issues:
- Firebase: https://firebase.google.com/support
- Netlify: https://www.netlify.com/support
- GitHub: https://github.com/contact

---

**Ready to deploy? Choose your platform and follow the steps above! 🚀**

