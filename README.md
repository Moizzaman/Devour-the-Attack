<!-- Animated 3D Cyber Banner Header -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:040406,35:1b002b,70:5c0011,100:00ffcc&height=240&section=header&text=DEVOUR%20THE%20ATTACK&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Interactive%203D%20Horror%20Cybersecurity%20Escape%20Room%20%7C%20BreachQuest&descAlignY=60&descSize=19" width="100%" />

  <!-- Animated Terminal Typing Effect -->
  <a href="https://Moizzaman.github.io/Devour-the-Attack">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=21&duration=2600&pause=650&color=00FFCC&center=true&vCenter=true&width=760&lines=%3E+BOOTING+3D+WEBGL+BREACHQUEST+NODE...;%3E+Decrypt+the+clues.+Devour+the+attack.;%3E+NUTECH+Information+Security+(BSCS+CS-25A);%3E+Click+PLAY+LIVE+DEMO+to+enter+the+chamber" alt="3D Terminal Typing SVG" />
  </a>

  <br/><br/>

  <!-- Interactive Action Badges -->
  <a href="https://Moizzaman.github.io/Devour-the-Attack">
    <img src="https://img.shields.io/badge/▶_PLAY_LIVE_3D_DEMO-00ffcc?style=for-the-badge&logo=googlechrome&logoColor=black" />
  </a>
  <a href="https://github.com/Moizzaman/Devour-the-Attack">
    <img src="https://img.shields.io/badge/GITHUB_REPOSITORY-ff2a6d?style=for-the-badge&logo=github&logoColor=white" />
  </a>
  <br/>
  <img src="https://img.shields.io/badge/COURSE-INFORMATION_SECURITY-0d0d0d?style=flat-square&logo=hackthebox&logoColor=00ffcc" />
  <img src="https://img.shields.io/badge/RENDERER-THREE.JS_%2F_WEBGL-000000?style=flat-square&logo=three.js&logoColor=white" />
  <img src="https://img.shields.io/badge/FRONTEND-HTML5_%7C_CSS3_%7C_JS-7a0019?style=flat-square&logo=javascript&logoColor=white" />
  <img src="https://img.shields.io/badge/HOSTING-GITHUB_PAGES-1f2328?style=flat-square&logo=githubpages&logoColor=00ffcc" />

  <br/><br/>

  <!-- 3D Depth Preview Card (Swap in assets/intro.gif when ready) -->
  <a href="https://Moizzaman.github.io/Devour-the-Attack">
    <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGl2b3B1eXp6bTJ0b3B1eXp6bTJ0b3B1eXp6bTJ0b3B1eXp6/26tn33aiTi1jkl6H6/giphy.gif" width="82%" alt="Interactive 3D Cyber Preview" />
  </a>
  <br/>
  <sub><i>Interactive preview slot — replace with <code>assets/intro.gif</code> for your own in-game opening footage.</i></sub>
</div>

---

## 🕯️ Mission Briefing

> *"Every system has a vulnerability. Every corridor hides a threat. Neutralize the breach before the curse locks you in."*

**DEVOUR THE ATTACK** (also documented during development as *COUNTER THE CURSE*) is a browser-based **3D horror cybersecurity escape room** inspired by co-op survival horror titles (*Devour* & *Pacify*). Built for the **NUTECH Information Security (BreachQuest)** project, it pairs real-time 3D navigation and atmospheric tension with hands-on security puzzles.

---

## 🧭 System Architecture & Modules

| Layer / Module | Responsibilities | Stack / Focus |
| :--- | :--- | :--- |
| **3D Viewport & Camera** | First-person exploration, lighting, fog, pointer lock, and spatial depth | `Three.js` / `WebGL` |
| **Cybersecurity Puzzles** | Clue decryption, anomaly detection, threat containment, and escape logic | `Information Security` |
| **HUD & Feedback** | Diegetic prompts, objective tracking, audio/visual cues, and timers | `HTML5` / `CSS3` / `JS` |
| **Delivery Pipeline** | Instant zero-install browser access via GitHub Pages | `GitHub Pages` |

---

## 🌳 Repository Tree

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
