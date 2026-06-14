# Design Spec: Aero OS Desktop Anniversary Site

## 1. Introduction
This document outlines the design and architecture for the anniversary website dedicated to Cam, celebrating the June 15th anniversary. The website is styled completely in the **Frutiger Aero** aesthetic, featuring a simulated desktop operating system environment (reminiscent of Windows Vista/7 Aero Glass) with zero generative AI assets. All backgrounds, pictures, and audio are authentic assets provided by the user.

---

## 2. Aesthetic System (Frutiger Aero)
To capture the classic late 2000s skeuomorphic desktop vibe, the styling is configured with the following characteristics:
*   **Wallpaper**: Glacier/aurora sky-grass wallpaper using the user's authentic `bg.png` set as a fixed cover background.
*   **Aero Glass (Glassmorphism)**: Window frames use CSS backdrop-blur (`backdrop-filter: blur(20px) saturate(145%)`), border gradients simulating highlights, and a soft shadow drop.
*   **Typography**: Segoe UI and Tahoma-inspired sans-serif font family, featuring soft text drop shadows for readability.
*   **Skeuomorphism**: 3D glassy buttons with glossy gradients, metallic border finishes, and rotating CD disk art for the music player.
*   **Ornaments**: Floating organic CSS bubble particles rising behind the windows.

---

## 3. Desktop Architecture & Components
The application is structured as a client-side windowing system inside the Next.js app (`apps/web`):

### 3.1. Desktop Workspace
*   **Icons**: Double-clickable desktop shortcuts with classic gloss frames:
    *   📂 *Our Memories* (Timeline Explorer)
    *   🖼️ *Photo Gallery* (Aero Photo Viewer)
    *   💿 *Music Player* (Aero Media Player)
    *   📝 *Love Letter.txt* (Notepad editor)
*   **Widgets (Sidebar)**:
    *   **Aero Calendar**: A glassy calendar widget highlighting June 15th.
    *   **Sticky Note**: A yellow post-it note showing a sweet welcome note for Cam.

### 3.2. Draggable Window Manager
*   Manages an array of window states: `{ id, title, isOpen, isMinimized, isMaximized, position, zIndex }`.
*   Clicking a window increases its z-index relative to others to bring it to focus.
*   Draggable area binds to the window titlebar.
*   Includes Vista-style Minimize, Maximize, and Close control buttons.

### 3.3. Windows Programs (Applications)
1.  **Aero Explorer (Timeline)**:
    *   Simulates a file explorer. Clicking folders reveals specific dates and notes of key relationship milestones.
2.  **Aero Photo Viewer (Gallery)**:
    *   Loads the user's pictures from `/assets`.
    *   Includes next/prev controls, a thumbnail strip, and a slideshow toggle.
3.  **Aero Media Player (Music)**:
    *   Loads and plays `/assets/music.mp3` (Rico Blanco - Balisong - Transformed).
    *   Displays a rotating skeuomorphic CD disk when playing, along with an interactive progress bar, track name, volume slider, and play/pause controls.
4.  **Notepad (Love Letter)**:
    *   Simulates a classic text editor.
    *   Displays a heartfelt letter to Cam with a retro-digital monospace font and typing effect.

---

## 4. Technical Implementation & Data Flow
*   **Framework**: Next.js 15 (App Router) + React (Client Components for the desktop state).
*   **Styling**: Tailwind CSS v4 using inline theme tokens and custom utility classes for glassmorphism.
*   **Assets**: Copying the 30 asset files (images, music, video) from `/mnt/GamesAndStuff/Anniversary Website/site/assets` to `apps/web/public/assets`.
*   **State Management**: React `useState` and simple mouse/touch event handlers for window dragging and sizing to avoid heavy library dependencies.

---

## 5. Verification Checklist
- [ ] Drag-and-drop behaves smoothly without window jump.
- [ ] Clicking a window brings it to the top layer.
- [ ] Music player successfully plays `music.mp3` with working control toggles.
- [ ] Image assets render at correct aspect ratios in the photo viewer.
- [ ] The theme looks consistent on standard desktop and tablet screens.
