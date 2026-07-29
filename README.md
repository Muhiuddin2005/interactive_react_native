# TikTok Clone - React Native Interactive Application

A feature-rich, high-performance **TikTok Clone** mobile application built using **React Native**, **TypeScript**, and **React Navigation**. Designed with rich modern UI aesthetics, interactive dark-mode components, and smooth 3D animations.

---

## 🌟 Executive Summary for Project Lead

This repository contains the complete implementation of the TikTok mobile client experience, featuring authentic social video interactions, state management, and modern UI micro-animations.

---

## ✨ Key Features & Technical Highlights

### 1. 🎬 Cinematic 3D Video Feed
- **Edge-to-Edge Display**: Full screen video rendering with translucent status bar integration (`Dimensions.get('screen')`).
- **3D Perspective Flip (`rotateX`)**: Interactive card perspective rotation (`12deg` to `-12deg`) as users scroll between videos.
- **Parallax Vertical Shift & Depth Scale**: Dynamic card scaling (`0.82x` to `1.0x`) and non-focused item dimming (`0.25` opacity) using native driver `Animated.FlatList` interpolations.

### 2. ❤️ Interactive Double Tap & Pop-Up Animations
- **Double Tap Pop Heart**: Screen-centered spring pop-up heart animation (`1.3x` scale with smooth opacity fade out) on video like toggling.
- **Dynamic Counters**: Real-time optimistic like & comment count updates using immutable state patterns.

### 3. 💬 Dark-Mode Sliding Comment Sheet
- **TikTok-Style Modal**: Custom sliding bottom sheet modal (`65%` height) with dark theme (#181818).
- **Letter Avatars & Dynamic Colors**: Random vibrant avatar colors (`#6C5CE7`, `#00CEC9`, etc.) generated per commenter.
- **Immutable Comment Additions**: Prepends new user comments to top of list (`index 0`).

### 4. 🔒 Authentication & Guarded Routing
- **Mandatory Form Validation**: Enforced required validation on both Username/Email and Password inputs.
- **Staggered Entrance UI**: Spring scale logo entrance with slide-up form inputs.
- **Conditional Stack Router**: Clean separation between `AuthStack` and `AppStack` via `AuthContext`.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: React Native 0.86.2
- **Language**: TypeScript 5.8.3
- **Navigation**: React Navigation 7.0 (Native Stack)
- **State Management**: React Context API & Local State Hooks
- **Build Toolchain**: Android SDK 36 (compileSdk) / SDK 35 (targetSdk), NDK r27 (`27.1.12297006`), OpenJDK 21 (JBR)

---

## 📦 Offline APK Build Instructions

### Standalone Offline APK Location
After compiling the bundle, the APK binary can be located at:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Steps to Re-build Offline APK
1. **Bundle Offline JavaScript Assets**:
   ```bash
   npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res/
   ```
2. **Build Standalone APK**:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```

---

## 🚀 Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start Dev Server**:
   ```bash
   npx expo start --android
   ```
3. **Run on Android Emulator**:
   ```bash
   npx react-native run-android
   ```
