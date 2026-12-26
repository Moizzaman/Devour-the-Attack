<div align="center">

# DEVOUR THE ATTACK
### 3D Horror Cybersecurity Escape Room · BreachQuest

[![Live Demo](https://img.shields.io/badge/▶_PLAY_LIVE_3D_DEMO-00ffcc?style=for-the-badge&logo=googlechrome&logoColor=black)](https://Moizzaman.github.io/Devour-the-Attack)
[![GitHub Repo](https://img.shields.io/badge/REPO-DEVOUR_THE_ATTACK-ff2a6d?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Moizzaman/Devour-the-Attack)

`Information Security` · `Three.js / WebGL` · `HTML5 / CSS3 / JS` · `GitHub Pages`

</div>

---

## Mission Briefing

> *"Every system has a vulnerability. Every corridor hides a threat. Neutralize the breach before the curse locks you in."*

**DEVOUR THE ATTACK** (also documented during development as *COUNTER THE CURSE*) is a browser-based **3D horror cybersecurity escape room** inspired by co-op survival horror titles (*Devour* & *Pacify*). Built for the **NUTECH Information Security (BreachQuest)** project, it pairs real-time 3D navigation and atmospheric tension with hands-on security puzzles.

---

## System Architecture & Modules

| Layer / Module | Responsibilities | Stack / Focus |
| :--- | :--- | :--- |
| **3D Viewport & Camera** | First-person exploration, lighting, fog, pointer lock, and spatial depth | `Three.js` / `WebGL` |
| **Cybersecurity Puzzles** | Clue decryption, anomaly detection, threat containment, and escape logic | `Information Security` |
| **HUD & Feedback** | Diegetic prompts, objective tracking, audio/visual cues, and timers | `HTML5` / `CSS3` / `JS` |
| **Delivery Pipeline** | Instant zero-install browser access via GitHub Pages | `GitHub Pages` |

---

## Repository Tree

```text
Devour-the-Attack/
├── index.html                  # Main entry point & 3D WebGL canvas
├── README.md                   # Interactive project documentation
├── css/
│   ├── style.css               # Base layout, dark theme & 3D HUD frames
│   └── animations.css          # Glitch, pulse & transition effects
├── js/
│   ├── main.js                 # Scene initialization, render loop & resize handler
│   ├── controls.js             # Movement, camera & interaction raycasting
│   ├── puzzles.js              # Cybersecurity challenges & validation logic
│   └── audio.js                # Ambient horror & UI sound triggers
└── assets/
    ├── textures/               # PBR / diffuse & bump maps
    ├── models/                 # 3D props & room geometry (if external)
    └── media/                  # Screenshots, opening GIFs & promo clips
```

---

## Interactive Field Manual

<details>
<summary><b>Controls & Survival Guide</b></summary>
<br/>

- **Move:** `W` `A` `S` `D` or Arrow Keys
- **Look Around:** Mouse movement (click inside the canvas to engage pointer lock)
- **Interact / Decrypt:** `E` or Left Click on terminals, notes, and locks
- **Survival Tip:** Track lighting shifts and terminal logs together—guessing wastes time when the threat closes in.

</details>

<details>
<summary><b>Security Concepts & Task Dependencies</b></summary>
<br/>

- **Dependencies:** Scene & asset loading → player/camera setup → puzzle state machine → win/breach resolution.
- **Core Themes:** Encoding/decoding clues, spotting indicators of compromise (IoCs), access-control logic, and incident response under pressure.

</details>

<details>
<summary><b>Run Locally (VS Code / Browser)</b></summary>
<br/>

1. Clone the repo:
   ```cmd
   git clone [https://github.com/Moizzaman/Devour-the-Attack.git](https://github.com/Moizzaman/Devour-the-Attack.git)
   ```
2. Open the folder in **Visual Studio Code**.
3. Launch `index.html` using **Live Server** (recommended over `file://` so WebGL assets and modules load cleanly).

</details>

<details>
<summary><b>Adding Your Own Opening Screenshot / GIF</b></summary>
<br/>

- Drop a screenshot or short GIF into `assets/media/` (for example `assets/media/preview.png`), then add `![Preview](assets/media/preview.png)` to the README and push.
- Keep full-resolution recordings with audio in a **GitHub Release** or external video link for grading demos.

</details>

---

## Team Members (NUTECH — BSCS, Section CS-25A)

| Team Member | Registration ID |
| :--- | :--- |
| **Moiz Zaman** | `F25605137` |
| **Mir Muhammad Hussain** | `F25605149` |
| **Dawood Ahmed** | `F25605104` |
| **Hamza Rashid** | `F25605154` |
| **Khadeeja Zeeshan** | `F25605140` |

---

## Live Deployment

- **Live 3D Demo:** https://Moizzaman.github.io/Devour-the-Attack
- **GitHub Repository:** https://github.com/Moizzaman/Devour-the-Attack
