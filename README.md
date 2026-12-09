<div align="center">

<img src="assets/icon.png" alt="Hobify logo" width="110" />

# Hobify

**Track your hobbies, hit your goals, and share the journey.**

A cross-platform mobile app built with React Native & Expo for logging hobby sessions, managing a media library of movies, shows, games and books, setting goals, planning sessions, and connecting with a community of fellow hobbyists.

![Expo](https://img.shields.io/badge/Expo-58-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.x-764ABC?logo=redux&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black)
![Jest](https://img.shields.io/badge/Tested%20with-Jest-C21325?logo=jest&logoColor=white)

</div>

---

## 📸 Screenshots

| Home | Hobby Detail | Log Activity | Goals |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/home.png" width="200" /> | <img src="screenshots/hobby-detail.png" width="200" /> | <img src="screenshots/log-session.png" width="200" /> | <img src="screenshots/goals.png" width="200" /> |

| Calendar | Collection | Community Feed | Profile |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/calendar.png" width="200" /> | <img src="screenshots/collection.png" width="200" /> | <img src="screenshots/social-feed.png" width="200" /> | <img src="screenshots/profile.png" width="200" /> |

---

## ✨ Features

### 🎯 Hobby tracking
- Create hobbies with a custom **name, type, category, colour and icon**.
- Two hobby types: **activity** hobbies (e.g. guitar, running), tracked by time, and **media** hobbies (e.g. movies, gaming, reading), tracked by the items you consume.
- Per-hobby dashboard with **total hours, day streak, session count**, the current week's activity, active goals and your collection.

### ⏱️ Session logging
- Log sessions with a **duration, date and optional notes**.
- For media hobbies, pick an item from your library or search for a new one, then set its **rating and status**.

### 🎬 Media library
- Built-in search across three external catalogues:
  - **TMDB** for movies & TV shows
  - **IGDB** for video games
  - **Open Library** for books
- A **Collection** screen and a detail page for each item, showing its synopsis and your logged activity.

### 🏆 Goals
- Goal types: **Weekly Hours**, **Sessions / Week**, **Streak Days** and **Items Completed**.
- Animated **progress rings** and a consistency overview.

### 📅 Calendar & planning
- A monthly calendar showing logged sessions.
- **Plan future sessions** with a hobby, a description, a duration and notes; upcoming plans appear on the Home screen.

### 🏠 Home dashboard
- Today's stats at a glance, a **7-day activity chart**, upcoming plans, recent activity and "Jump Back In" shortcuts.

### 👥 Community
- A social feed with posts typed as **Progress, Achievement, Milestone, Discussion or Question**.
- Tag a hobby or a media item in a post, and comment on others' posts.
- **Follow** other users and view their profiles, hobbies and posts.
- **Community Guides**: write and read long-form guides with simple markdown (`**bold**`, `- bullets`).

### 👤 Profile
- Firebase email/password authentication with session persistence.
- Edit your display name and avatar (camera or photo library).
- View your posts, followers and following.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Expo SDK 58](https://expo.dev) · React Native 0.88 · React 19.3 |
| Navigation | React Navigation 7 (bottom tabs + native stacks) |
| State | Redux Toolkit + React-Redux |
| Backend | Firebase Authentication & Cloud Firestore |
| Media APIs | TMDB · IGDB · Open Library |
| UI | `lucide-react-native`, `@expo/vector-icons`, `expo-linear-gradient`, `react-native-svg` |
| Utilities | `date-fns`, `react-native-uuid`, `expo-image-picker` |
| Testing | Jest + React Native Testing Library |
| Builds | EAS Build |

---

## 📁 Project Structure

```
hobify/
├── App.js                 # Root: Redux provider, auth gate & navigators
├── firebaseConfig.js      # Firebase initialisation (reads env vars)
├── assets/                # App icon, splash, favicon
├── components/            # Reusable UI (HobbyCard, GoalCard, PostCard, WeeklyChart, BottomNav…)
├── screens/               # One file per screen (Home, Calendar, Goals, SocialFeed, Profile…)
├── services/              # Firebase auth/Firestore + TMDB, IGDB, Open Library clients
├── slices/                # Redux slices: auth, hobbies, sessions, goals, posts, comments,
│                          #   follows, guides, plannedActivities
├── store/                 # Redux store configuration
├── utils/                 # Time formatting & stats helpers
└── __tests__/             # Jest unit/component tests
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm
- The [Expo Go](https://expo.dev/go) app on your phone, or an Android emulator / iOS simulator
- A [Firebase](https://console.firebase.google.com/) project with **Email/Password Authentication** and **Cloud Firestore** enabled
- API credentials for [TMDB](https://www.themoviedb.org/settings/api) and [IGDB (Twitch)](https://api-docs.igdb.com/#getting-started)

### 1. Clone and install

```bash
git clone https://github.com/shayaanamir/hobify.git
cd hobify
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
# Firebase
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=

# Media APIs
EXPO_PUBLIC_TMDB_API_KEY=        # v3 API key or v4 read-access (Bearer) token
EXPO_PUBLIC_IGDB_CLIENT_ID=
EXPO_PUBLIC_IGDB_ACCESS_TOKEN=
```

> Open Library needs no API key.

### 3. Run the app

```bash
npm start          # Start the Expo dev server, then scan the QR code with Expo Go
npm run android    # Open on an Android emulator/device
npm run ios        # Open on the iOS simulator (macOS only)
```

---

## 🧪 Testing

```bash
npm test
```

The test suite covers `HobbyCard`, the auth slice, the IGDB service and the time helpers.

---

## 📦 Building

Builds are configured with [EAS](https://docs.expo.dev/build/introduction/) (see `eas.json`):

```bash
npx eas build --platform android --profile preview      # Internal-distribution APK
npx eas build --platform android --profile production   # Store build
```

---

## 🙏 Acknowledgements

- Movie & TV data from [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
- Game data from [IGDB](https://www.igdb.com/).
- Book data from [Open Library](https://openlibrary.org/).
