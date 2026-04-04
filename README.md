<div align="center">
  <h1>🎬 HDHUB4K</h1>
  <p>A high-performance, modern React 19 application for browsing movies.</p>

  ![React](https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react)
  ![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite)
  ![React Router](https://img.shields.io/badge/React_Router-7.13-CA4245?style=for-the-badge&logo=react-router)
  ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.2-38B2AC?style=for-the-badge&logo=tailwind-css)
</div>

<br />

## 📖 Overview

HDHUB4K is a cinematic movie browsing application designed to deliver an exceptional user experience with dynamic UIs and robust data fetching techniques. It demonstrates modern React architecture patterns utilizing **React Router v7 loaders and actions** for optimized rendering and data mutation workflows.

## 🏗️ Architecture & Tech Stack

This project is built using a modern frontend ecosystem to ensure type safety, fast builds, and an optimized bundle size.

- **Core Framework:** React 19
- **Bundler & Tooling:** Vite (ESM-based lightning-fast HMR)
- **Routing:** React Router v7 (Data APIs configured via `createBrowserRouter`)
- **Styling:** Tailwind CSS v4 (Utility-first CSS)
- **Linting:** ESLint v9 flat config
- **API Integration:** TMDB (or custom API service)

## 🧩 Key Technical Implementations

- **Data Fetching with Loaders:** 
  Utilizes React Router Loaders (`GetApiData`, `MovieDetailsLoader`) to fetch API data before route rendering preventing janky loading states.
- **Form Actions:**
  Leverages React Router Actions (`contactData`) for handling form submissions server-side-style without triggering full page reloads or relying completely on manual state management.
- **Atomic-inspired Component Structure:** 
  UI components (`Card`, `MovieDetail`) are isolated from Page layouts (`Home`, `Movie`, `SignIn`), ensuring maximum reusability.
- **Glassmorphism UI:** 
  Advanced Tailwind configuration utilized to create transparent, blurred, and layered UI components representing a premium aesthetic.

## 🚀 Getting Started

Follow these instructions to set up the project locally for development and testing.

### Prerequisites

- Node.js (v18.x or later recommended)
- npm or yarn or pnpm

### Quick Start

1. **Clone the Repository**
   ```bash
   git clone <your-repo-url>
   cd router-ro
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create an `.env` file in the root directory:
   ```env
   # API Configuration
   VITE_API_URL=https://api.themoviedb.org/3
   VITE_API_KEY=your_api_key_here
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:5173`.*

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Runs the app in development mode with Hot Module Replacement.
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run lint`: Runs ESLint to statically analyze the code and find potential issues.
- `npm run preview`: Boot up a local web server that serves the files from the `dist` folder.

## 📂 Project Structure

```text
src/
├── api/                  # API clients, loaders, and action handlers
│   ├── GetApiData.js
│   └── getmoviedetails.js
├── assets/               # Static media files (images, icons)
├── components/           # Reusable building blocks
│   ├── layouts/          # Persistent scaffolding (Header, Footer, Applayouts)
│   └── UI/               # Presentational elements (Card, Typography, etc)
├── pages/                # Top-level route components mapped to URLs
│   ├── Home.jsx
│   ├── Movie.jsx
│   ├── SignIn.jsx
│   ├── SignUp.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── App.jsx               # Defines createBrowserRouter structure
├── index.css             # Tailwind base layers and custom directives
└── main.jsx              # React DOM mounting
```

## 🛠️ Contribution Guidelines

We welcome contributions! To contribute:

1. Fork the repository
2. Create a new feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request ensuring you detail the changes and their impact.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
