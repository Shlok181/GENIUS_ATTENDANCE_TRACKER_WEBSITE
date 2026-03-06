# Mobile App Build Guide (Android & iOS)

This project is fully configured to be built as a native Android and iOS application using **Capacitor**.

## 📺 Video Tutorials & Visual Guides

Since I cannot generate video files directly, here are the best video tutorials to follow for each step. Click the links to watch:

### 1. Setting up the Environment
*   **Goal:** Install Node.js, Android Studio, and Xcode.
*   **Watch:** [Setting up Capacitor Environment (YouTube)](https://www.youtube.com/results?search_query=capacitor+environment+setup+android+ios)
*   **Official Docs:** [Capacitor Environment Setup](https://capacitorjs.com/docs/getting-started/environment-setup)

### 2. Initializing the Project
*   **Goal:** Create the Android and iOS native projects.
*   **Command:** `npm run mobile:setup`
*   **Watch:** [Adding Android/iOS to Capacitor Project (YouTube)](https://www.youtube.com/results?search_query=capacitor+add+android+ios+platform)

### 3. Generating App Icons
*   **Goal:** Create all icon sizes from your logo.
*   **Command:** `npm run mobile:assets`
*   **Watch:** [Generating Capacitor Assets (YouTube)](https://www.youtube.com/results?search_query=capacitor+assets+generate+icons)

### 4. Building & Running on Device
*   **Goal:** Run your app on a real phone or emulator.
*   **Command:** `npm run mobile:open:android` or `npm run mobile:open:ios`
*   **Watch:**
    *   [Running Capacitor App on Android Studio (YouTube)](https://www.youtube.com/results?search_query=run+capacitor+app+android+studio)
    *   [Running Capacitor App on Xcode (YouTube)](https://www.youtube.com/results?search_query=run+capacitor+app+xcode)

---

## Quick Start (Text Guide)

### 1. One-Time Setup
Run this command once to initialize the Android and iOS projects:

```bash
npm run mobile:setup
```

### 2. Generate App Icons
Generate all required icon sizes and splash screens from your logo:

```bash
npm run mobile:assets
```

### 3. Build & Sync
Whenever you make changes to your code, run this to update the native apps:

```bash
npm run mobile:build
```

### 4. Open & Run
Open the native project to build the final app (APK/IPA) or run on a device/emulator:

**Android:**
```bash
npm run mobile:open:android
```
*Click the green "Run" button in Android Studio.*

**iOS (Mac Only):**
```bash
npm run mobile:open:ios
```
*Click the "Run" button in Xcode.*

## Requirements

- **Node.js**: Installed on your computer.
- **Android Studio**: Required for Android builds.
- **Xcode**: Required for iOS builds (Mac only).
- **CocoaPods**: Required for iOS dependencies (`sudo gem install cocoapods`).

## Troubleshooting

- **"JAVA_HOME" not set?** Ensure you have a JDK installed and the `JAVA_HOME` environment variable set.
- **Assets not updating?** Run `npm run mobile:assets` followed by `npm run mobile:build`.
- **Build errors?** Ensure your Android Studio and Xcode are up to date.
