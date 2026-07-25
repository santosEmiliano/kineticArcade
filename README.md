# KineticArcade

> A modern, interactive web-based game gallery where you are the controller. Play classic arcade games using nothing but your hands and computer vision.

<!-- Placeholder for future banner  ![KineticArcade Banner](https://via.placeholder.com/1200x400?text=KineticArcade+-+Gesture+Controlled+Gaming) -->

## 🚀 About The Project

KineticArcade is an experimental web application that bridges the gap between classic arcade gaming and modern computer vision. Instead of using a keyboard or mouse, players control games using hand gestures captured by a webcam.
The project uses **MediaPipe** to detect 21 3D landmarks on the player's hands in real-time. These coordinates are streamed instantly via **WebSockets** to a **React** frontend, translating physical movements into in-game actions seamlessly.

### ✨ Features

- **Zero-Touch Control:** Play games entirely through hand tracking.
- **Real-Time Responsiveness:** Powered by WebSockets and Python asyncio for ultra-low latency between gestures and game actions.
- **Robust Game Engine:** Custom `useGameLoop` React hook leveraging `requestAnimationFrame` for consistent 60fps frame-independent physics, bypassing React's virtual DOM bottlenecks.
- **Global Context:** Hand tracking state is managed via Context API (`HandTrackingProvider`), providing coordinates and pinch gestures globally to any game.
- **Modern UI/UX:** A sleek, animated game gallery built with React, Vite, React Router, and TailwindCSS.

## 🏗️ Architecture (Turborepo Monorepo)

The project is structured as a Monorepo managed by **Turborepo** and **pnpm workspaces**, separating the heavy computer vision backend from the fast frontend.

```text
KineticArcade/
├── apps/
│   ├── api/       # Python Backend (MediaPipe, WebSockets)
│   └── web/       # React Frontend (Vite, Game Engines, UI)
├── packages/      # (Future shared packages)
├── package.json   # Workspace root
└── turbo.json     # Turborepo pipeline configuration
```

### Technology Stack

- **Frontend (`apps/web`):** React 18, Vite, TailwindCSS, React Router DOM, HTML5 Canvas.
- **Backend (`apps/api`):** Python 3, FastAPI, OpenCV, MediaPipe, Websockets, Asyncio.
- **Tooling:** Turborepo, pnpm.

## 🗺️ Roadmap

- [x] Project Setup & Architecture Boilerplate (Turborepo)
- [x] Backend: Webcam integration & MediaPipe Hand Tracking setup
- [x] Backend: WebSocket Server implementation with async task management
- [x] Frontend: WebSocket Client & Virtual Hand (Landmarks) rendering
- [x] Frontend: Global state management via Context API
- [x] Frontend: React Router implementation & UI Gallery
- [x] Frontend: Custom 60fps Game Engine hook (`useGameLoop`)
- [x] **Game 1:** Pong (Vector physics, CPU AI, Pinch to start, Y-axis control)
- [ ] **Game 2:** Space Invaders (Pinch to shoot, X-axis to steer)

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v18+)
- pnpm (v8+)
- Python (v3.10+)

### 1. Backend Setup (Computer Vision API)

Navigate to the API app and set up a virtual environment:

```bash
cd apps/api
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Frontend Setup

From the root directory of the monorepo, install all node dependencies:

```bash
pnpm install
```

### 3. Running the Project
Thanks to **Turborepo**, you don't need to manage multiple terminals. The backend API is configured with its own `package.json` that automatically activates the Python virtual environment and starts the server alongside the React frontend.

From the root directory, simply run:
```bash
pnpm dev
```
Turborepo will concurrently start both the FastAPI/WebSocket backend and the Vite frontend.
Visit `http://localhost:5173` to start playing!
