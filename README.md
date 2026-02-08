# StayWise: Hyperlocal Housing for Bachelors 🏠

**StayWise** is a full-stack mobile application designed to streamline the painful process of finding housing (PGs, hostels, and flats) for students and bachelors. The platform emphasizes real-time availability, location-based searching via an integrated map interface, and a user-friendly filtering system.

---

## ✨ Features

*   **Map-Based Discovery:** An integrated `MapScreen` allows users to find properties in specific hyperlocal areas.
*   **User Authentication:** Secure login, signup, and authentication flows using Firebase.
*   **Robust Filtering:** A `FilterModel` component enables detailed searching based on price, location, and property type.
*   **Property Cards:** Clean, informative `PropertyCard` components to display essential details at a glance.
*   **Scalable Architecture:** Built with a serverless backend approach using Firebase.

## 🚀 Tech Stack

*   **Frontend:** [React Native (Expo)](https://reactnative.dev)
*   **Backend & DB:** [Google Firebase](https://firebase.google.com) (Auth, Firestore/Real-time Database)
*   **Language:** JavaScript / TypeScript (`.tsx` files visible in structure)
*   **Navigation:** Expo Router / React Navigation

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need Node.js and npm installed on your machine.
*   [Node.js & npm](https://nodejs.org)
*   [Expo CLI](https://docs.expo.dev) (`npm install -g expo-cli`)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com
    cd StayWise
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure Firebase:**
    *   Create a new project in the [Firebase Console](https://console.firebase.google.com).
    *   Add a web app to your Firebase project and copy the configuration snippet.
    *   Create a file named `firebaseConfig.js` in your project root and paste your config there:
        ```javascript
        // firebaseConfig.js
        import { initializeApp } from 'firebase/app';
        // TODO: Replace with your project's actual configuration object
        const firebaseConfig = {
          apiKey: "...",
          authDomain: "...",
          projectId: "...",
          storageBucket: "...",
          messagingSenderId: "...",
          appId: "..."
        };

        const app = initializeApp(firebaseConfig);
        // Add auth and database exports here
        ```
4.  **Run the application:**
    ```bash
    npm start
    ```
    Scan the QR code with the Expo Go app on your mobile device to view the app locally.

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.

---

**Author:** Kovur Shameel Ahmed LinkedIn- https://www.linkedin.com/in/kovur-shameel-ahmed-22a88431b/ 

