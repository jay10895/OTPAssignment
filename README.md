# OTP Verification App

A production-ready OTP Verification screen built using React Native and TypeScript.

This project demonstrates scalable architecture, reusable components, custom hooks, and clean UI practices commonly used in real-world mobile applications.

---

# Features

* 4 Digit OTP Verification
* Auto Focus Input Navigation
* Backspace Navigation Support
* OTP Paste Support
* Verify Button Loading State
* Mock API Delay Handling
* Countdown Timer
* Resend OTP Functionality
* Disabled Verify State
* Keyboard Handling
* Responsive UI
* Reusable Components
* TypeScript Support
* Custom Hooks
* Clean Architecture

---

# Tech Stack

* React Native
* TypeScript
* React Hooks
* Functional Components

---

# Folder Structure

```txt
src/
 ├── components/
 ├── screens/
 ├── hooks/
 ├── services/
 ├── constants/
 ├── utils/
 └── types/
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Install Dependencies

```bash
npm install
```

---

# Running The Project

## Start Metro

```bash
npx react-native start
```

## Run Android

```bash
npx react-native run-android
```

## Run iOS

```bash
npx react-native run-ios
```

---

# Architecture Decisions

This project follows a modular and scalable architecture approach.

### Components

Reusable UI components such as:

* OTPInput
* AppButton
* Timer

### Hooks

Custom hooks are used to separate business logic from UI.

Example:

* useCountdown

### Services

Mock API logic is isolated inside service files.

### Utilities

Helper functions are separated for better maintainability.

---

# OTP Features

### Auto Focus

Automatically moves to next input after entering a digit.

### Backspace Navigation

Moves to previous input on delete.

### Paste Support

Supports pasting complete OTP directly.

### Countdown Timer

Resend OTP becomes active after 60 seconds.

---

# Assumptions

* OTP length is fixed to 4 digits
* Verification API is mocked using timeout
* Internet/API errors are simulated locally

---

# Future Improvements

* API integration
* Unit testing
* Dark mode support
* Accessibility improvements
* Animation enhancements

---

# Author

Jay Kadecha
React Native Developer
