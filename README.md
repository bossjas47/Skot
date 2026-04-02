# RoV Draft Arena - Firebase Edition

A modern draft training system for Realm of Valor (RoV) built with React and Firebase.

## Features

- 🎮 **Single Player Draft** - Practice against AI with realistic timers
- 🎯 **Liquid Glass UI** - Beautiful, modern interface
- 🔥 **Firebase Integration** - Real-time data sync
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- 🚀 **SPCK Editor Compatible** - Easy to develop and run

## Quick Start

### 1. Clone or Download

```bash
git clone https://github.com/yourusername/rov_draft_firebase.git
cd rov_draft_firebase
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Using with SPCK Editor

1. Open SPCK Editor on your Android device
2. Create a new project or open this folder
3. Install dependencies: `npm install`
4. Run dev server: `npm run dev`
5. Open the preview in SPCK Editor's built-in browser

## Firebase Configuration

The app uses Firebase for authentication and data storage:

- **Project ID**: psl-esport
- **Auth Domain**: psl-esport.firebaseapp.com

User data is stored in Firestore collections:
- `drafts` - Draft history
- `userStats` - User statistics

## Project Structure

```
rov_draft_firebase/
├── firebaseConfig.js          # Firebase setup
├── App.jsx                    # Main app component
├── main.jsx                   # Entry point
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── pages/
│   ├── Home.jsx              # Home page
│   └── SinglePlayerDraft.jsx  # Draft training page
├── services/
│   └── draftService.js       # Firebase operations
├── styles/
│   ├── Home.css              # Home page styles
│   └── SinglePlayerDraft.css  # Draft page styles
└── package.json              # Dependencies
```

## How to Play

1. **Start Training** - Click the "Start Training" button on the home page
2. **Draft Phase** - You'll see a 30-second timer for each phase
3. **Ban/Pick** - Select heroes to ban or pick based on the current phase
4. **AI Response** - The AI automatically responds to your actions
5. **Save Draft** - After all 15 phases, save your draft to Firestore

## Draft Order

The draft follows the standard RoV competitive format:

- **Phases 1-3**: Ban phase (3 bans per team)
- **Phases 4-8**: Pick phase (5 picks per team)

Each phase has a 30-second timer that auto-advances.

## Technologies Used

- **React 19** - UI framework
- **Firebase 12** - Backend & authentication
- **Framer Motion** - Animations
- **Vite** - Build tool
- **CSS 3** - Styling with Liquid Glass effects

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

### Add a New Feature

1. Create a new component in `pages/` or `components/`
2. Add styles in `styles/`
3. Update `App.jsx` to include the new route
4. Test with `npm run dev`

### Modify Draft Logic

Edit `services/draftService.js` to change:
- Hero list
- Draft order
- Timer duration
- Firestore operations

## Troubleshooting

### App won't load in SPCK Editor

- Make sure all dependencies are installed: `npm install`
- Check that port 5173 is available
- Clear browser cache and reload

### Firebase errors

- Verify Firebase credentials in `firebaseConfig.js`
- Check Firestore security rules in Firebase Console
- Ensure internet connection is active

### Heroes not showing

- Check that `HEROES` array in `draftService.js` is populated
- Verify image URLs are accessible

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for RoV Draft Training**
