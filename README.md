# 🚢 Captain Wobble-Beard's Underpants Disaster!

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Web_Audio_API-000000?style=for-the-badge&logo=web-audio-api&logoColor=white" alt="Web Audio API" />
  <img src="https://img.shields.io/badge/Canvas-FF6F61?style=for-the-badge&logo=canvas&logoColor=white" alt="Canvas" />
</p>

An atmospheric, scroll-driven interactive graphic novel and comedy adventure built for kids. Guide Captain Wobble-Beard in his secret submarine—the *S.S. Plunger*—to recover his red polka-dot pants from a snoring deep-sea anglerfish! 

Inspired by the scrolling aesthetics of the acclaimed **SBS: The Boat**, this project brings storytelling to life using advanced CSS3 transforms, physical rocking calculations, canvas particle systems, and live cartoon sound synthesis.

---

## 🌟 Key Features

*   🌊 **Out-of-Phase Rocking Parallax**: The entire screen sways continuously. The background ocean videos rotate in the *opposite* direction of the comic frames, creating a highly realistic optical illusion of a vessel tossing against the horizon.
*   💨 **Scroll-Velocity Turbulence**: Fast scrolling accumulates momentum, making the panels list and rock more dramatically before damping smoothly back to a gentle ocean roll.
*   🫧 **Smiley Bubble Particle Canvas**: An optimized `<canvas>` overlay rendering floating bubbles with tiny wiggling smiley faces. Bubbles detect mouse proximity and drift away on hover.
*   🔊 **Synthesized Web Audio (Zero Audio Assets)**: Sounds are generated entirely in real-time using oscillator graphs:
    *   *Springy Boings*: High-pitched pitch sweeps when tapping disco jellies.
    *   *Funny Poots*: Goofy synth sound effects when clicking the anglerfish.
    *   *Bubble Pops*: Quiet water-pop sounds emitted during rapid scrolling.
*   ⚡ **Buttery Smooth 60fps Performance**: Avoids layout thrashing by caching DOM selections and using the `IntersectionObserver` to run viewport bounding calculations *only* on panels currently visible on screen.
*   🤖 **Auto-Scroll Engine**: A hands-free reading assistant button that scrolls the page automatically. Auto-scroll pauses instantly when a manual wheel scroll, touch start, or drag is detected.

---

## 📖 The Story

*   **Chapter I: The Underpants Heist! (0m)** - A cheeky seagull steals the Captain's pants right off the clothesline and drops them into a soggy storm.
*   **Chapter II: The Octopus Tickle-Attack! (200m - 1,000m)** - A giant octopus grabs the sub as a squeeze toy. The hull giggles as the Captain tickles its suction cups to break free.
*   **Chapter III: The Jellyfish Disco! (1,000m - 4,000m)** - The sub crashes a deep-sea rave populated by neon, sunglass-wearing jellyfish.
*   **Chapter IV: The Sleeping Angler! (4,000m - 10,000m)** - The stinky pants are found being worn by a giant snoring anglerfish as a cozy sleeping mask.

---

## 🛠️ Technology Stack

*   **Frontend**: Semantic HTML5 & Vanilla CSS3 (Custom Variables, Flexbox, Grids, 3D Transforms).
*   **Graphics**: Canvas API (particle loops, collision avoidance) + Inline SVG shapes.
*   **Audio**: Web Audio API (LFO modulations, triangle/sine sweeps, master gain nodes).
*   **Animation**: `requestAnimationFrame` + `IntersectionObserver` for performant scroll-bound triggers.
*   **Fonts**: Google Fonts (`Fredoka` for comic book headings, `Comic Neue` for narrations).

---

## 🚀 Quick Start

To launch and run the interactive novel locally:

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/abyssal-voyage.git
    cd abyssal-voyage
    ```

2.  **Start a local server**:
    Since the application uses local assets and video streaming, it should be run on a local server. You can spin one up instantly:
    
    *Using Python:*
    ```bash
    python -m http.server 8000
    ```
    *Using Node.js (`http-server`):*
    ```bash
    npx http-server -p 8000
    ```

3.  **Open in your browser**:
    Navigate to `http://localhost:8000`.

---

## ⚙️ Performance Optimizations

Unlike basic parallax templates that freeze browsers during scroll, this project is built for performance:
*   **Viewport Caching**: Panels are only tracked while visible. When a panel scrolls off-screen, it is removed from the active loop array, saving critical CPU calculations.
*   **Will-Change Hints**: The browser promotes moving backgrounds to dedicated GPU layers, avoiding heavy page repaints.
*   **Squared Distance Math**: Bubble mouse-avoidance loops compare squared values (`dx*dx + dy*dy < 8100`) rather than calling the costly square root function `Math.sqrt()` on every single coordinate update.
