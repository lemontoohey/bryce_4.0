# Bryce.40

A web-based tribute to Bryce 4.0, recreating the iconic retro-futurist interface and 3D terrain generation capabilities using modern web technologies.

![Bryce.40](https://img.shields.io/badge/Bryce-4.0-blue) ![React](https://img.shields.io/badge/React-18+-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178c6) ![Three.js](https://img.shields.io/badge/Three.js-R3F-000000)

## 🎨 Features

- **Atmospheric Sky Rendering** - Custom shader-based sky with horizon glow and atmospheric perspective
- **Procedural Terrain Generation** - Noise-based terrain displacement with fractal Brownian Motion
- **Custom Trackball Controls** - Bryce-style virtual trackball interaction (left-click rotate, right-click pan, scroll zoom)
- **Object Creation & Editing** - Create primitives (Box, Sphere, Cylinder, Plane) and edit them in real-time
- **Retro-Futurist UI** - Skeuomorphic interface with pill-shaped buttons and horizontal sliders
- **Real-time Object Manipulation** - Position, rotation, and scale controls with visual selection feedback

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/bryce_4.0.git
cd bryce_4.0

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🛠️ Tech Stack

- **Framework**: React (Vite)
- **Language**: TypeScript
- **3D Engine**: React Three Fiber (R3F) + Three.js
- **Helpers**: @react-three/drei
- **Styling**: Custom CSS Modules (Bryce-themed)
- **Shaders**: GLSL (Custom shaders for terrain and atmospheric effects)
- **State Management**: Zustand

## 📁 Project Structure

```
src/
├── components/
│   ├── UI/              # Main Toolbar, Create Palette, Edit Palette
│   ├── Viewport/         # R3F Canvas, Scene, Sky, Terrain
│   └── Controls/         # Custom Trackball controls
├── store/                # Zustand store (scene objects, camera settings)
├── shaders/              # Custom GLSL shaders
└── assets/
    └── fonts/            # Retro bitmap-style fonts
```

## 🎮 Controls

### Viewport Navigation
- **Left-click + drag**: Rotate camera around scene
- **Right-click + drag**: Pan camera
- **Mouse wheel**: Zoom in/out

### Object Interaction
- **Click object**: Select for editing
- **Click empty space**: Deselect
- **Use sliders**: Adjust position, rotation, scale

### Creating Objects
- Use the **Create Palette** (left sidebar) to add primitives
- Objects appear at position [0, 2, 0] above the terrain

## 🎨 Design Philosophy

This project aims to capture the distinct "alien" skeuomorphic UI aesthetic of Bryce 4.0:
- Dark greys (#2b2b2b) with teal accents (#00c8c8)
- Custom bitmap-style fonts (Share Tech Mono)
- "Pill" shaped buttons
- Virtual trackballs for rotation
- Horizontal sliders that fill with color
- Heavy "dashboard" frame around the viewport

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎯 Roadmap

- [ ] Sky Lab controls for atmospheric editing
- [ ] Material editor for objects
- [ ] Terrain editing tools
- [ ] Export/import scene functionality
- [ ] Animation timeline
- [ ] Render to image/video

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

MIT License - feel free to use this project for learning or your own projects.

## 🙏 Acknowledgments

- Original Bryce 4.0 by MetaCreations (Kai Krause)
- Inspired by the retro-futurist design philosophy of late 1990s software

---

**Built with ❤️ as a tribute to Bryce 4.0**
