# Anvic's Portfolio

A personal portfolio website showcasing my work as a Computer Science graduate (Software Engineering) from FEU Alabang. It highlights my AI internship, certifications and five projects spanning computer vision, AI tooling, web and desktop apps, UI/UX design and game development.

## Table of Contents
- [About](#about)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Setup and Installation](#setup-and-installation)
- [Project Structure](#project-structure)
- [Certifications](#certifications)
- [Projects](#projects)
- [Contact](#contact)
- [License](#license)

## About
Hi! I'm Anvic, a Computer Science graduate (Software Engineering) from FEU Alabang, based in Cavite. I like turning ideas into working software, and I care as much about how it feels to use as how it runs.

I worked as an AI intern at Lamina Studios (January to July 2026), where my capstone projects included a local media-processing app for road object detection (Flask, OpenCV, TensorFlow) and a logistics intelligence system built on FastAPI, an ML risk model and n8n automation. Alongside that, my own projects span computer vision, a personal AI assistant, a task planner, UI/UX design and game development.

Ultimately, my goal is to build practical software that offers real-world solutions to real-world problems.

## Features
- **Midnight dark theme** with a teal accent and a cursor-reactive animated network background (HTML canvas)
- **Motion throughout:** staggered scroll reveals, a typing effect in the hero, a scroll progress bar, magnetic buttons and an active-section nav highlight
- **Scroll-based project showcase:** each project slides in with its details and media
- **Certifications section** with verifiable credential links
- **Image lightbox** with captions, previous/next arrows and keyboard support (arrow keys, Esc)
- **Responsive layout** for desktop, tablet and mobile
- **Accessibility:** animations are disabled for visitors who prefer reduced motion

## Technologies Used
- HTML5
- CSS3 (custom properties, grid, flexbox, animations)
- Vanilla JavaScript (IntersectionObserver, Canvas API)
- Google Fonts: Space Grotesk, IBM Plex Sans, IBM Plex Mono
- Hosted with GitHub Pages

## Setup and Installation
No build step or dependencies are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/anvicdelossantos/<repository-name>.git
   cd <repository-name>
   ```
2. Open `index.html` in your browser, or serve the folder locally:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

To deploy, push to GitHub and enable GitHub Pages for the repository.

## Project Structure
```
Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── 1x1.png              # profile photo
    ├── Certification/
    ├── ThrowAway/
    ├── Bookbound/
    ├── Hysteria/
    ├── Planhour/
    └── MRVN/                # architecture diagram
```

## Certifications
IT Specialist certifications issued through Certiport, a Pearson VUE business.

| Certification | Awarded | Verify |
| --- | --- | --- |
| Python | June 15, 2024 | [Credly](https://www.credly.com/badges/95e7747e-4dab-41fb-8d2c-e834288fd759/public_url) |
| Java | November 18, 2023 | [Credly](https://www.credly.com/badges/38683f77-6986-4d7a-addf-2f2bdd0ed70e/public_url) |

## Projects
### Project M.R.V.N. - Personal AI Assistant
A personal assistant that runs locally on my machine. It understands plain-language requests, then manages tasks and reminders, reads and flags Gmail, and remembers facts about me over time. It can be used from a desktop window or Telegram.

- **Technologies**: Python, FastAPI, Google Gemini (function calling), SQLite, Gmail API, Telegram Bot API, PyQt6
- **Key Features**: Natural-language tasks and reminders, desktop and Telegram notifications, persistent memory, Gmail triage, proactive pattern detection that only acts after confirmation
- **Challenges**: Resolving relative times and ambiguous references reliably, making destructive actions safe (email deletion needs a two-step, expiring confirmation), handling API quota limits with retries, and keeping the agent core separate from its clients so a phone app can plug in later

### Planhour - Task Planner
A task and deadline planner that runs in the browser or as a packaged desktop app. It combines a dashboard, calendar and activity tracking with reminders you can set in minutes, hours or days before a deadline.

- **Technologies**: Python, FastAPI, SQLite (aiosqlite), vanilla JavaScript, JWT auth, pywebview, PyInstaller
- **Key Features**: Dashboard with stats and streaks, calendar view, activity heatmap, flexible reminders, notification panel and desktop toasts, guest mode, dark mode
- **Challenges**: Moving the reminder check to a background server loop so alerts don't depend on an open tab, migrating the database safely between versions, and packaging everything into a desktop .exe with a writable per-user data folder

### ThrowAway - Smart Waste Segregation System
A smart waste segregation system utilizing CNN and YOLOv8 for real-time object classification and detection, successfully integrated into a custom conveyor belt mechanism. Built as my college thesis.

- **Technologies**: Python, PyTorch, YOLOv8, Arduino
- **Key Features**: Real-time waste classification, Automated sorting mechanism, High accuracy classification
- **Challenges**: Implementing a waste segregation system into a conveyor belt
- [Watch Project Video](https://www.youtube.com/watch?v=jDZmFPpwzVI)

### Bookbound - Subscription-Based Platform
A conceptualized and prototyped subscription-based platform designed to promote local literature and academic resources, emphasizing accessibility and seamless UI/UX design. Created for the Design Thinking course.

- **Technologies**: Figma
- **Key Features**: Subscription management, Local content promotion, User-friendly interface
- **Challenges**: Designing intuitive UI/UX, Implementing payment integration
- [Watch Project Video](https://www.youtube.com/watch?v=Rm9r76j5BZU)

### Hysteria - Mobile Game
A mobile game developed in Unity featuring procedural level generation powered by the Fisher-Yates algorithm, focused on optimized performance and efficient entity randomization. Created for the Mobile App Development course.

- **Technologies**: Unity, C#, Fisher-Yates Algorithm
- **Key Features**: Procedural level generation, Optimized performance, Dynamic entity placement
- **Challenges**: Balancing randomization with gameplay balance, Performance optimization

## Contact
Feel free to reach out!

- **Email**: [anvic.chua@gmail.com](mailto:anvic.chua@gmail.com)
- **LinkedIn**: [linkedin.com/in/anvic-delossantos-96769634a](https://www.linkedin.com/in/anvic-delossantos-96769634a)
- **GitHub**: [github.com/anvicdelossantos](https://github.com/anvicdelossantos)
- **Phone**: +63 906 502 2956

## License
&copy; Anvic Delos Santos. All rights reserved.
