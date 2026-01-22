# 🔴 Retro Pokedex Demo

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![PokeAPI](https://img.shields.io/badge/PokeAPI-EF5350?style=for-the-badge&logo=pokemon&logoColor=white)

> **A highly interactive, retro-styled Pokedex aimed at demonstrating advanced API integration patterns and dynamic UI state management.**

---

## 🎯 Project Overview

This project serves as a technical proof-of-concept (PoC) designed to showcase the power of **dynamic API consumption** in a modern React application.

Beyond simple data fetching, this application demonstrates how to handle:

- **Complex Nested Data**: Recursively parsing evolution chains from separate API endpoints.
- **Real-time Interactivity**: Instant search with local autocomplete and fallback to global API queries.
- **Dynamic Theming**: UI components that adapt their styling (colors, badges) based on the data received (Pokemon types).
- **Multimedia Integration**: Using the Web Audio API to create a soundscape that responds to user actions.

## ✨ Key Features

- **🔍 Smart Search**:
  - Instant autocomplete from a localized index of 2000+ Pokemon.
  - Seamless transition to global API fetching for detailed data.
- **🧬 Evolution Chains**:
  - Recursive logic to traverse and render multi-stage evolution paths.
  - Interactive navigation: Click an evolution to jump to its data.
- **🎨 Dynamic UI/UX**:
  - **Retro Aesthetic**: Custom pixel-art styling and CRT effects.
  - **Contextual Design**: Card borders and backgrounds change automatically based on Pokemon types.
- **🔊 Immersive Audio**:
  - Custom sound effects for typing, clicking, and opening actions.
  - Integration of authentic Pokemon cries directly from the API.

## 🛠️ Technical Highlights

This project emphasizes **clean architecture** and **user experience** in API-driven development:

- **Efficient Data Handling**: Minimizing API calls while ensuring data freshness.
- **React Hooks**: Custom hooks (e.g., `useRetroAudio`) for abstracting complex logic like audio context management.
- **State Management**: Handling complex loading, error, and success states for a smooth user journey.

## 🚀 Getting Started

1.  **Clone the repository**

    ```bash
    git clone https://github.com/MatiasRocha92/pkedex.git
    cd pokedex-demo
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

---

_Developed by [Matias Rocha] - 2024_
