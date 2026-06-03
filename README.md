# 🌌 Universe Simulator

A real-time N-body gravity simulation built with vanilla JavaScript and HTML5 Canvas. Create stars, collide planets, and watch orbital mechanics unfold in your own interactive cosmic sandbox.

## Features

- **N-Body Physics** — Every object gravitationally attracts every other object in real time
- **4 Body Types** — Planets, Stars, Black Holes, and Asteroids, each with unique properties
- **Inelastic Collisions** — Bodies merge on contact with momentum conservation
- **Drag-to-Launch** — Click and drag on the canvas to set spawn position and launch velocity
- **Adjustable Gravity** — Tune the gravitational constant G with a live slider
- **Save/Load** — Login and save your universe state to localStorage
- **Sci-Fi UI** — Glassmorphism panels with neon accents

## Project Structure

```
/
├── index.html          # Home / landing page
├── simulator.html      # Main simulation engine
├── profile.html        # User profile & saved universes
├── about.html          # Project info & physics explanation
├── css/
│   └── style.css       # Global sci-fi styles
└── js/
    ├── auth.js         # Mock auth & session (localStorage)
    ├── body.js         # Celestial Body class
    ├── physics.js      # Gravity & collision engine
    ├── universe.js     # Canvas controller & game loop
    └── ui.js           # Controls & event listeners
```

## Getting Started

No build step required — just open `index.html` in a browser, or serve with any static file server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## How to Use the Simulator

1. Select a spawn type (Planet, Star, Black Hole, Asteroid)
2. **Click and drag** on the canvas — release to launch the body with velocity
3. Adjust the **Gravity Constant** slider to change attraction strength
4. Use **Pause/Reset** to control the simulation
5. **Login** (top nav) and hit **Save Universe State** to persist your creation

## Physics Notes

- Gravity uses Newton's law: `F = G * m1 * m2 / r²` with a softening factor of `+100` to prevent singularities
- Collisions are inelastic — the larger body absorbs the smaller, gaining 50% of its mass and growing in radius
- Trails are capped at 50 points per body for performance
