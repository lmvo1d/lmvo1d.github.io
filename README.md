# Cyberpunk Developer Portfolio

> "WAKE UP, SAMURAI. WE HAVE A PORTFOLIO TO BUILD."

A fully immersive, cyberpunk-themed portfolio website built with **React**, **TypeScript**, and **Tailwind CSS**. Designed to bridge the gap between retro-futuristic aesthetics and modern web performance.

## 🚀 Features

### 🎨 Immersive Cyberpunk UI
-   **Terminal Interface**: Custom `TerminalUI` component with "Init" sequences and blinking cursors.
-   **Matrix Rain**: Dynamic background effect using HTML5 Canvas (`MatrixRain` component).
-   **Glitch Effects**: Custom `GlitchText` component and scanline overlays providing a VHS/hacker aesthetic.
-   **Neon Aesthetics**: High-contrast green/magenta color palette with glowing borders and shadows.

### 🛡️ Secure Communication System
The Contact section is more than just a form—it's a secured transmission channel:
-   **EmailJS Integration**: Serverless email transmission directly from the client.
-   **Cyberpunk CAPTCHA**: Custom-built security clearance protocol requiring authentication codes (`SECURITY_CLEARANCE_REQUIRED`).
-   **Auto-Regeneration**: Security codes rotate automatically after successful transmissions.
-   **Visual Feedback**: System status indicators (TRANSMITTING, SECURITY_BREACH, TRANSMISSION_COMPLETE).

### 📹 Media & Projects
-   **Video Logs**: Embedded YouTube section using `youtube-nocookie` for privacy-first viewing without tracking errors.
-   **Project Grid**: Responsive cards with hover states, direct GitHub links, and tech stack tags.

### 📱 Responsive Design
-   **Mobile-First**: Fully responsive layout that adapts to all screen sizes.
-   **Smart Layouts**: Hero section reorders content on mobile (Photo → Name) for better UX.

---

## 🛠️ Tech Stack

-   **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Lucide React](https://lucide.dev/) (Icons)
-   **Animation**: [Framer Motion](https://www.framer.com/motion/)
-   **Services**: [EmailJS](https://www.emailjs.com/)

---

## ⚙️ Setup & Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/lmvo1d/lmvo1d.github.io.git
    cd lmvo1d.github.io
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure EmailJS**
    -   Create an account at [EmailJS](https://www.emailjs.com/).
    -   Update `src/components/Contact.tsx` with your keys:
        -   `SERVICE_ID`
        -   `TEMPLATE_ID`
        -   `PUBLIC_KEY`

4.  **Run Locally**
    ```bash
    npm run dev
    ```

5.  **Build for Production**
    ```bash
    npm run build
    ```

---

## 📂 Project Structure

```
src/
├── components/       # UI Components (Hero, Projects, TerminalUI, etc.)
├── assets/          # Static assets (images, icons)
├── content.ts       # Centralized content configuration
├── App.tsx          # Main application layout
└── main.tsx         # Entry point
```

---

*System Status: ONLINE*
*Security Level: MAXIMUM*
