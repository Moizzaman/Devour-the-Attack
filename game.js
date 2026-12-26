/* ==========================================================================
   COUNTER THE CURSE // PACIFY-STYLE FARM HORROR ENGINE
   - 5 Separate High-Definition Farmhouses, 3D Trees & 3D Moon
   - Invisible Stalking Ghost Entity (hidden in world; strikes suddenly
     without warning)
   - Maximum-volume jumpscare audio + aggressive horror jumpscare visuals
   ========================================================================== */

// --- 0. EXTERNAL MEDIA CONFIGURATION (ALL IN SAME FOLDER) ---
const MEDIA_CONFIG = {
  titleVideoSrc: "119266-717347129_medium.mp4",
  endingVideoSrc: "28237-368501613_medium.mp4",
  endingPlaybackRate: 1.5,

  titleAudioSrc: "universfield-cinematic-paranormal-horror-498207.mp3",
  backgroundAudioSrc: "universfield-scary-music-box-165983.mp3",
  jumpscareAudioSrc: "soumages-jumpscare-v3-335600.mp3",

  // Replace with your exact ending audio filename if different
  endingAudioSrc: "ending.mp3",

  titleAudioVolume: 0.55,
  backgroundVolume: 0.45,
  jumpscareVolume: 1.0,
  endingAudioVolume: 0.75
};

// --- 1. 5 SEPARATE FARM BUILDINGS WITH LINKED RELICS & ANSWERS HIDDEN ---
const ALTARS = [
  {
    id: 0,
    room: "HOUSE 01 // MAIN FARMHOUSE",
    buildingCenter: { x: -24, z: -22 },
    pos: { x: -24, z: -24.5 },
    cluePos: { x: -27.2, z: -19.2 },
    clueTitle: "RELIC 01: FARMHOUSE PACKET LOG",
    clueBody:
      "FARMHOUSE DESK LOG — HOUSE 01:\n" +
      "\"An unauthorized connection was logged inside the Main Farmhouse:\n\n" +
      " SRC_IP: 10.0.13.7  -->  DST_PORT: 4444 [CURSE_BINDING]\n\n" +
      " Inspect the packet details carefully to seal Altar 01.\"",
    title: "ALTAR 01 // PORT BINDING SEAL",
    question:
      "Which 4-digit destination port number appears on the intercepted packet inside the Main Farmhouse?",
    answers: ["4444"],
    solved: false
  },
  {
    id: 1,
    room: "HOUSE 02 // RED HAY BARN",
    buildingCenter: { x: 24, z: -22 },
    pos: { x: 24, z: -24.5 },
    cluePos: { x: 27.2, z: -19.2 },
    clueTitle: "RELIC 02: BARN BEAM CIPHER",
    clueBody:
      "CARVED ON BARN BEAM — HOUSE 02:\n" +
      "\"A single cursed word was shifted across the alphabet.\n" +
      " Use the Shift Toolbox at Altar 02 until a clear word emerges:\n\n" +
      " ENCRYPTED WORD:  F X U V H\"",
    title: "ALTAR 02 // CAESAR CIPHER SEAL",
    question:
      "Use the Shift Toolbox below on 'F X U V H' to uncover the hidden word and enter it:",
    answers: ["CURSE"],
    hasShiftToolbox: true,
    cipherSource: "FXUVH",
    solved: false
  },
  {
    id: 2,
    room: "HOUSE 03 // SMOKE SHED",
    buildingCenter: { x: -24, z: 22 },
    pos: { x: -24, z: 19.5 },
    cluePos: { x: -27.2, z: 24.8 },
    clueTitle: "RELIC 03: SMOKE SHED LEDGER",
    clueBody:
      "TACKED TO SHED WALL — HOUSE 03:\n" +
      "\"Three relic hashes were checked against their original records:\n\n" +
      " [RELIC-A] Expected: 9f86d08...  |  Actual: 9f86d08...\n" +
      " [RELIC-B] Expected: 4b22777...  |  Actual: 0000000...\n" +
      " [RELIC-C] Expected: ef2d127...  |  Actual: ef2d127...\"",
    title: "ALTAR 03 // INTEGRITY SEAL",
    question:
      "Compare the expected and actual hashes on Relic 03. Which relic identifier has a tampered hash? (RELIC-A, RELIC-B, or RELIC-C):",
    answers: ["RELIC-B", "RELIC B", "B"],
    solved: false
  },
  {
    id: 3,
    room: "HOUSE 04 // GUEST COTTAGE",
    buildingCenter: { x: 24, z: 22 },
    pos: { x: 24, z: 19.5 },
    cluePos: { x: 27.2, z: 24.8 },
    clueTitle: "RELIC 04: COTTAGE GATE LOG",
    clueBody:
      "FOUND IN GUEST COTTAGE — HOUSE 04:\n" +
      "\"The gatekeeper database recorded this suspicious login string:\n\n" +
      " PAYLOAD:  admin' OR '1'='1' --\n\n" +
      " Identify the two-word vulnerability technique exploited here.\"",
    title: "ALTAR 04 // GATEWAY BREACH SEAL",
    question:
      "What two-word database exploit technique is shown by the payload on Relic 04?",
    answers: ["SQL INJECTION", "SQLI"],
    solved: false
  },
  {
    id: 4,
    room: "HOUSE 05 // RITUAL CHAPEL",
    buildingCenter: { x: 0, z: -38 },
    pos: { x: 0, z: -40.5 },
    cluePos: { x: 3.4, z: -35.2 },
    clueTitle: "RELIC 05: CHAPEL FINAL OATH",
    clueBody:
      "ALTAR INSCRIPTION — RITUAL CHAPEL:\n" +
      "\"Etched beneath the chapel lectern is the final seal code:\n\n" +
      " SEAL CODE:  VIGIL-05\"",
    title: "ALTAR 05 // FINAL RITUAL CORE",
    question:
      "Enter the seal code etched beneath the lectern on Relic 05 inside the Ritual Chapel:",
    answers: ["VIGIL-05", "VIGIL 05", "VIGIL05"],
    solved: false
  }
];

// --- 2. MULTI-STAGE AUDIO ENGINE (WITH AMPLIFIED JUMPSCARE GAIN & FALLBACKS) ---
class RealisticHorrorAudio {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.stepTimer = 0;
    this.unlocked = false;
    this.initPromise = null;
    this.jumpscareGainNode = null;
    this.jumpscareRouted = false;
    this.desiredTrack = null;

    this.titleAudio = this.createTrack(MEDIA_CONFIG.titleAudioSrc, true, MEDIA_CONFIG.titleAudioVolume);
    this.bgAudio = this.createTrack(MEDIA_CONFIG.backgroundAudioSrc, true, MEDIA_CONFIG.backgroundVolume);
    this.jumpscareAudio = this.createTrack(MEDIA_CONFIG.jumpscareAudioSrc, false, MEDIA_CONFIG.jumpscareVolume);
    this.endingAudio = this.createTrack(MEDIA_CONFIG.endingAudioSrc, false, MEDIA_CONFIG.endingAudioVolume);
  }

  createTrack(src, loop, volume) {
    const el = new Audio();
    el.preload = "auto";
    el.loop = loop;
    el.volume = Math.max(0, Math.min(1, volume));
    el.failed = false;

    el.addEventListener("error", () => {
      el.failed = true;
      const mediaErr = el.error;
      console.warn(
        `[Audio Error] Failed to load "${src}" (code: ${mediaErr ? mediaErr.code : "unknown"}).`
      );
    });

    el.addEventListener("canplay", () => {
      el.failed = false;
      if (this.unlocked && this.desiredTrack === el && el.paused) {
        el.play().catch(() => {});
      }
    });

    el.src = src;
    return el;
  }

  updateAudioButtonLabel() {
    const btn = document.getElementById("btn-audio");
    if (!btn) return;
    btn.textContent = this.unlocked ? "SOUND: ON" : "SOUND: CLICK TO ENABLE";
  }

  async init() {
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = (async () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !this.ctx) {
          this.ctx = new AC();
          this.createNoiseBuffer();
          this.setupAmplifiedJumpscareAudio();
        }
        if (this.ctx && this.ctx.state === "suspended") {
          await this.ctx.resume();
        }
        this.unlocked = true;
      } catch (err) {
        console.warn("Audio init error:", err);
        this.unlocked = true;
      } finally {
        this.updateAudioButtonLabel();
        this.syncAudioState();
        this.initPromise = null;
      }
    })();

    return this.initPromise;
  }

  setupAmplifiedJumpscareAudio() {
    if (!this.ctx || !this.jumpscareAudio || this.jumpscareRouted) return;
    try {
      const source = this.ctx.createMediaElementSource(this.jumpscareAudio);
      this.jumpscareGainNode = this.ctx.createGain();
      this.jumpscareGainNode.gain.value = 1.8;
      source.connect(this.jumpscareGainNode);
      this.jumpscareGainNode.connect(this.ctx.destination);
      this.jumpscareRouted = true;
    } catch (err) {
      console.warn("Amplified jumpscare gain fallback (using direct element playback):", err);
    }
  }

  createNoiseBuffer() {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.75;
    }
  }

  playTrack(audioEl) {
    if (!audioEl || !this.unlocked || audioEl.failed) return;
    if (audioEl.readyState === 0) {
      audioEl.load();
    }
    if (audioEl.paused) {
      audioEl.play().catch((err) => {
        console.warn(`Playback blocked or failed for "${audioEl.src}":`, err);
      });
    }
  }

  syncAudioState() {
    if (typeof cinematicActive !== "undefined" && cinematicActive) {
      this.desiredTrack = this.endingAudio;
    } else if (typeof gameActive !== "undefined" && gameActive) {
      this.desiredTrack = (typeof modalOpen !== "undefined" && modalOpen) ? null : this.bgAudio;
    } else {
      this.desiredTrack = this.titleAudio;
    }

    if (!this.unlocked) return;

    [this.titleAudio, this.bgAudio, this.endingAudio].forEach((track) => {
      if (track === this.desiredTrack) {
        this.playTrack(track);
      } else if (track === this.endingAudio) {
        this.stopTrack(track);
      } else {
        this.pauseTrack(track);
      }
    });
  }

  pauseTrack(audioEl) {
    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
  }

  stopTrack(audioEl) {
    if (!audioEl) return;
    audioEl.pause();
    try {
      audioEl.currentTime = 0;
    } catch (_) {}
  }

  playFallbackJumpscareSting() {
    if (!this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.value = 0.8;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.9, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.ctx.destination);
    noise.start(now);
    noise.stop(now + 0.9);

    [110, 155.56, 440, 880].forEach((freq) => {
      const osc = this.ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + 0.75);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.85);
    });
  }

  async playJumpscareSound() {
    await this.init();
    if (!this.jumpscareAudio || this.jumpscareAudio.failed) {
      this.playFallbackJumpscareSting();
      return;
    }
    try {
      this.jumpscareAudio.currentTime = 0;
      this.jumpscareAudio.volume = MEDIA_CONFIG.jumpscareVolume;
      await this.jumpscareAudio.play();
    } catch (err) {
      console.warn("Jumpscare audio playback failed, using synth fallback:", err);
      this.playFallbackJumpscareSting();
    }
  }

  playFootstep(sprinting = false) {
    if (!this.ctx || !this.noiseBuffer || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(sprinting ? 115 : 92, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.09);
    oGain.gain.setValueAtTime(sprinting ? 0.2 : 0.12, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(oGain);
    oGain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);

    const scuff = this.ctx.createBufferSource();
    scuff.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 950;
    const sGain = this.ctx.createGain();
    sGain.gain.setValueAtTime(sprinting ? 0.08 : 0.04, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    scuff.connect(filter);
    filter.connect(sGain);
    sGain.connect(this.ctx.destination);
    scuff.start(now, Math.random() * 1.5, 0.09);
  }

  playClick() {
    if (!this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.05);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playClueRead() {
    if (!this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    [392, 523.25].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.09, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.26);
    });
  }

  playWrongKey() {
    if (!this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(85, now + 0.28);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  async playAltarBanish() {
    await this.init();
    if (!this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    [220, 330, 440, 660].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      gain.gain.setValueAtTime(0.16, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + 1.85);
    });
  }
}

const sfx = new RealisticHorrorAudio();
window.sfx = sfx;

window.addEventListener("pointerdown", () => { sfx.init(); }, { passive: true });
window.addEventListener("touchstart", () => { sfx.init(); }, { passive: true });
window.addEventListener("keydown", () => { sfx.init(); }, { passive: true });

// --- 3. TITLE BACKGROUND VIDEO ---
function initTitleBackgroundVideo() {
  const titleVideo = document.getElementById("title-bg-video");
  if (!titleVideo) return;
  titleVideo.src = MEDIA_CONFIG.titleVideoSrc;
  titleVideo.muted = true;
  titleVideo.loop = true;
  titleVideo.play().catch(() => {});
  sfx.updateAudioButtonLabel();
  sfx.syncAudioState();
}

// --- 4. SUDDEN HORRIFYING JUMPSCARE OVERLAY ---
let jumpscareActive = false;
let jumpscareTimer = null;

function triggerSuddenJumpscare() {
  if (jumpscareActive) return;
  jumpscareActive = true;
  void sfx.playJumpscareSound();

  const overlay = document.getElementById("jumpscare-screen");
  const canvas = document.getElementById("jumpscare-canvas");
  if (!overlay || !canvas) {
    jumpscareActive = false;
    return;
  }

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  overlay.classList.remove("hidden");

  if (jumpscareTimer) clearInterval(jumpscareTimer);

  let frame = 0;
  jumpscareTimer = setInterval(() => {
    frame++;
    const w = canvas.width;
    const h = canvas.height;
    const zoom = 1.15 + frame * 0.055;

    const strobe = frame % 3;
    ctx.fillStyle = strobe === 0 ? "#030000" : strobe === 1 ? "#420107" : "#1a0002";
    ctx.fillRect(0, 0, w, h);

    for (let s = 0; s < 14; s++) {
      ctx.fillStyle = s % 2 === 0 ? "rgba(255, 25, 40, 0.22)" : "rgba(255, 255, 255, 0.12)";
      ctx.fillRect(0, Math.random() * h, w, 4 + Math.random() * 14);
    }

    ctx.save();
    ctx.translate(w / 2 + (Math.random() - 0.5) * 145, h / 2 + (Math.random() - 0.5) * 145);
    ctx.scale(zoom, zoom);

    ctx.fillStyle = "#060203";
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += Math.PI / 10) {
      const rad = 305 + (Math.random() - 0.5) * 35;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad + 15;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    const faceGrad = ctx.createRadialGradient(0, -15, 25, 0, 5, 225);
    faceGrad.addColorStop(0, "#f2e8dc");
    faceGrad.addColorStop(0.68, "#8c776c");
    faceGrad.addColorStop(1, "#1e090a");
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 152, 218, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#090001";
    ctx.beginPath();
    ctx.ellipse(-60, -40, 48, 56, -0.22, 0, Math.PI * 2);
    ctx.ellipse(60, -40, 48, 56, 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff828a";
    ctx.beginPath();
    ctx.ellipse(-60, -40, 31, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(60, -40, 31, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff0015";
    ctx.beginPath();
    ctx.arc(-60, -40, 11, 0, Math.PI * 2);
    ctx.arc(60, -40, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#050000";
    ctx.beginPath();
    ctx.ellipse(0, 88, 62, 112, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e8dec8";
    for (let tx = -42; tx <= 42; tx += 14) {
      ctx.beginPath();
      ctx.moveTo(tx - 6, -12);
      ctx.lineTo(tx + 6, -12);
      ctx.lineTo(tx, 22 + (Math.abs(tx) % 10));
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(tx - 5, 188);
      ctx.lineTo(tx + 5, 188);
      ctx.lineTo(tx, 154 - (Math.abs(tx) % 10));
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = "#b50312";
    ctx.lineWidth = 6;
    const drips = [
      [-60, -14, -68, 92],
      [60, -14, 70, 96],
      [-28, 185, -36, 235],
      [26, 185, 34, 240],
      [0, 198, -4, 248]
    ];
    drips.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    ctx.restore();

    if (frame > 20) {
      clearInterval(jumpscareTimer);
      jumpscareTimer = null;
      overlay.classList.add("hidden");
      jumpscareActive = false;
      resetGhostAfterScare();
    }
  }, 42);
}

// --- 4B. ENDING CINEMATIC + SCATTER-ROTATE "THE END" ---
let cinematicActive = false;

function buildScatteredTheEndText() {
  const container = document.getElementById("the-end-text");
  if (!container) return;
  container.innerHTML = "";
  container.classList.remove("assembled");

  const phrase = "THE END";
  [...phrase].forEach((ch, idx) => {
    const span = document.createElement("span");
    if (ch === " ") {
      span.className = "end-space";
      span.innerHTML = "&nbsp;";
    } else {
      span.className = "end-char";
      span.textContent = ch;

      const sx = (Math.random() - 0.5) * window.innerWidth * 0.9;
      const sy = (Math.random() - 0.5) * window.innerHeight * 0.85;
      const sz = 180 + Math.random() * 280;
      const rx = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 260);
      const ry = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 260);
      const rz = (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360);

      span.style.setProperty("--sx", `${sx.toFixed(0)}px`);
      span.style.setProperty("--sy", `${sy.toFixed(0)}px`);
      span.style.setProperty("--sz", `${sz.toFixed(0)}px`);
      span.style.setProperty("--rx", `${rx.toFixed(0)}deg`);
      span.style.setProperty("--ry", `${ry.toFixed(0)}deg`);
      span.style.setProperty("--rz", `${rz.toFixed(0)}deg`);
      span.style.setProperty("--delay", `${(idx * 0.14).toFixed(2)}s`);
    }
    container.appendChild(span);
  });
}

function revealTheEndAnimation() {
  const endOverlay = document.getElementById("the-end-overlay");
  const endText = document.getElementById("the-end-text");
  const returnBtn = document.getElementById("btn-end-return");
  if (!endOverlay || !endText) return;

  if (!endOverlay.classList.contains("hidden")) return;

  buildScatteredTheEndText();
  endOverlay.classList.remove("hidden");
  returnBtn?.classList.add("hidden");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      endText.classList.add("assembled");
    });
  });

  setTimeout(() => {
    returnBtn?.classList.remove("hidden");
  }, 2600);
}

function applyClosingVideoSpeed(videoEl) {
  if (!videoEl) return;
  videoEl.defaultPlaybackRate = MEDIA_CONFIG.endingPlaybackRate;
  videoEl.playbackRate = MEDIA_CONFIG.endingPlaybackRate;
}

function playEndingCinematic() {
  cinematicActive = true;
  gameActive = false;
  document.exitPointerLock?.();

  const cinematicModal = document.getElementById("ending-cinematic-modal");
  const cinematicVideo = document.getElementById("ending-cinematic-video");
  const endOverlay = document.getElementById("the-end-overlay");
  const returnBtn = document.getElementById("btn-end-return");

  if (!cinematicModal || !cinematicVideo) return;

  endOverlay?.classList.add("hidden");
  returnBtn?.classList.add("hidden");
  cinematicModal.classList.remove("hidden");

  cinematicVideo.src = MEDIA_CONFIG.endingVideoSrc;
  cinematicVideo.currentTime = 0;
  applyClosingVideoSpeed(cinematicVideo);

  cinematicVideo.onloadedmetadata = () => applyClosingVideoSpeed(cinematicVideo);
  cinematicVideo.onplay = () => applyClosingVideoSpeed(cinematicVideo);

  sfx.stopTrack(sfx.endingAudio);
  sfx.syncAudioState();

  cinematicVideo.ontimeupdate = () => {
    if (
      cinematicVideo.duration &&
      cinematicVideo.currentTime >= Math.max(0, cinematicVideo.duration - 6.0)
    ) {
      cinematicVideo.ontimeupdate = null;
      revealTheEndAnimation();
    }
  };

  cinematicVideo.onended = () => {
    cinematicVideo.ontimeupdate = null;
    revealTheEndAnimation();
  };

  cinematicVideo.play().then(() => {
    applyClosingVideoSpeed(cinematicVideo);
  }).catch(() => {
    revealTheEndAnimation();
  });
}

function resetGameForReplay() {
  ALTARS.forEach((al) => {
    al.solved = false;
  });

  interactables.forEach((it) => {
    if (it.type === "altar") {
      it.ringMat.color.setHex(0xd41928);
      it.orbMat.color.setHex(0xff4538);
    }
  });

  player.pos.set(0, 1.7, 34);
  player.yaw = 0;
  player.pitch = 0;
  player.stamina = 100;
  player.battery = 100;
  player.lanternOn = true;
  resetGhostAfterScare();

  document.getElementById("hud-nodes").textContent = "0 / 5 ALTARS BANISHED";
  document.getElementById("hud-dread").textContent = "PRESENCE: UNSEEN";
  document.getElementById("terror-vignette").style.opacity = "0";
}

// --- 5. HIGH-DEFINITION PROCEDURAL TEXTURES & PACIFY FARM WORLD ---
let scene, camera, renderer, playerLantern, ambientFill;
let colliders = [];
let interactables = [];
let flickeringLights = [];
let moonMesh = null;
let ghostGroup = null;
let ghostCooldown = 0;

let gameActive = false;
let modalOpen = false;
let activeChallenge = null;
let currentCipherSource = "FXUVH";
let currentCipherShift = 0;

const player = {
  pos: new THREE.Vector3(0, 1.7, 34),
  yaw: 0,
  pitch: 0,
  stamina: 100,
  battery: 100,
  lanternOn: true
};

const keys = {};

function makeSoilGrassTex() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1a2414";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 5500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const shade = Math.random();
    ctx.fillStyle = shade > 0.65 ? "#28381c" : shade > 0.25 ? "#141e0f" : "#2e2116";
    ctx.fillRect(x, y, 2 + Math.random() * 3, 2 + Math.random() * 3);
  }

  ctx.fillStyle = "#3d2b1d";
  ctx.fillRect(234, 0, 44, 512);
  ctx.fillRect(0, 234, 512, 44);

  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "#4f3927" : "#271a11";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

function makeMoonTex() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(115, 110, 15, 128, 128, 128);
  grad.addColorStop(0, "#fff8e7");
  grad.addColorStop(0.7, "#ddd4be");
  grad.addColorStop(1, "#a39a87");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const craters = [
    [72, 85, 22], [156, 74, 15], [134, 152, 28],
    [85, 168, 12], [176, 132, 11], [108, 56, 9]
  ];
  craters.forEach(([x, y, r]) => {
    ctx.fillStyle = "rgba(95, 88, 76, 0.35)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  return new THREE.CanvasTexture(c);
}

function makeTimberWallTex(baseHex = "#3b2318", trimHex = "#21120c") {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = trimHex;
    ctx.fillRect(0, y, 256, 3);
    for (let g = 0; g < 22; g++) {
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.fillRect(Math.random() * 256, y + 4 + Math.random() * 22, 30 + Math.random() * 55, 1.5);
    }
  }

  ctx.strokeStyle = trimHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 248);

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 1);
  return t;
}

function makeRoofTex(colorHex = "#241311") {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#110908";
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    for (let x = (y / 16) % 2 === 0 ? 0 : 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 16);
      ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

function init3D() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080d);
  scene.fog = new THREE.FogExp2(0x0b0908, 0.019);

  camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, 0.1, 180);
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  document.body.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight(0x7c8ab0, 0x1c1510, 0.82);
  scene.add(hemi);

  const moonDir = new THREE.DirectionalLight(0xb8ccf0, 0.95);
  moonDir.position.set(36, 56, -48);
  moonDir.castShadow = true;
  moonDir.shadow.mapSize.width = 1024;
  moonDir.shadow.mapSize.height = 1024;
  scene.add(moonDir);

  ambientFill = new THREE.PointLight(0xffbe7a, 0.9, 14);
  scene.add(ambientFill);

  playerLantern = new THREE.SpotLight(0xffe7bd, 4.8, 44, Math.PI / 3.9, 0.52, 1.0);
  playerLantern.castShadow = true;
  scene.add(playerLantern);
  scene.add(playerLantern.target);

  build3DMoon();
  buildFarmGroundAndPerimeter();
  buildSeparateFarmhouses();
  build3DTreesAndProps();
  buildRitualAltars();
  buildInvisibleStalkingGhost();
}

function build3DMoon() {
  const moonGeo = new THREE.SphereGeometry(5.5, 32, 32);
  const moonMat = new THREE.MeshBasicMaterial({
    map: makeMoonTex(),
    color: 0xfff6e0
  });
  moonMesh = new THREE.Mesh(moonGeo, moonMat);
  moonMesh.position.set(42, 58, -68);
  scene.add(moonMesh);

  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x9cb4e8,
    transparent: true,
    opacity: 0.16
  });
  const halo = new THREE.Mesh(new THREE.SphereGeometry(7.2, 24, 24), haloMat);
  moonMesh.add(halo);
}

function addBox(x, y, z, w, h, d, mat, solid = true, castShadow = true, receiveShadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = castShadow;
  m.receiveShadow = receiveShadow;
  scene.add(m);
  if (solid) colliders.push(new THREE.Box3().setFromObject(m));
  return m;
}

function buildFarmGroundAndPerimeter() {
  const groundMat = new THREE.MeshStandardMaterial({
    map: makeSoilGrassTex(),
    roughness: 0.92,
    metalness: 0.04
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const fenceMat = new THREE.MeshStandardMaterial({
    map: makeTimberWallTex("#4a3121", "#26170e"),
    roughness: 0.88
  });

  addBox(0, 2.2, -56, 112, 4.4, 1.2, fenceMat);
  addBox(0, 2.2, 56, 112, 4.4, 1.2, fenceMat);
  addBox(-56, 2.2, 0, 1.2, 4.4, 112, fenceMat);
  addBox(56, 2.2, 0, 1.2, 4.4, 112, fenceMat);

  const postMat = new THREE.MeshStandardMaterial({ color: 0x2d1c12, roughness: 0.9 });
  [[-10, 12], [10, 12], [-10, -8], [10, -8], [-12, -32], [12, -32]].forEach(([px, pz], idx) => {
    addBox(px, 0.65, pz, 0.25, 1.3, 0.25, postMat);
    addBox(px + 2.2, 0.65, pz, 0.25, 1.3, 0.25, postMat);
    addBox(px + 1.1, 0.95, pz, 2.4, 0.14, 0.12, postMat);
    addBox(px + 1.1, 0.5, pz, 2.4, 0.14, 0.12, postMat);

    if (idx % 2 === 0) {
      addBox(px - 1.2, 1.5, pz, 0.18, 3.0, 0.18, postMat);
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffb35c });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), bulbMat);
      bulb.position.set(px - 1.2, 3.05, pz);
      scene.add(bulb);
      const pt = new THREE.PointLight(0xff9c3d, 2.1, 18);
      pt.position.set(px - 1.2, 3.0, pz);
      scene.add(pt);
      flickeringLights.push({ pt, seed: idx * 2.1 });
    }
  });
}

function buildEnclosedFarmhouse(cfg) {
  const { cx, cz, w, d, wallTex, roofHex, doorSide = "south", lightColor = 0xff9a44 } = cfg;
  const h = 4.0;
  const wallT = 0.65;
  const doorW = 3.2;

  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.85 });
  const floorMat = new THREE.MeshStandardMaterial({
    map: makeTimberWallTex("#2e1e15", "#160e09"),
    roughness: 0.88
  });
  const roofMat = new THREE.MeshStandardMaterial({
    map: makeRoofTex(roofHex),
    roughness: 0.82
  });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x3b3835, roughness: 0.92 });
  const windowGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffb95e,
    emissive: 0x592c08,
    roughness: 0.3
  });

  addBox(cx, 0.18, cz, w + 0.5, 0.36, d + 0.5, stoneMat, false);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), floorMat);
  floor.position.set(cx, 0.38, cz);
  floor.receiveShadow = true;
  scene.add(floor);

  const buildWallWithDoor = (side) => {
    const isNorth = side === "north";
    const isSouth = side === "south";
    const isWest = side === "west";
    const isEast = side === "east";

    if (isNorth || isSouth) {
      const zPos = cz + (isNorth ? -d / 2 : d / 2);
      if (side === doorSide) {
        const segW = (w - doorW) / 2;
        addBox(cx - (doorW / 2 + segW / 2), h / 2, zPos, segW, h, wallT, wallMat);
        addBox(cx + (doorW / 2 + segW / 2), h / 2, zPos, segW, h, wallT, wallMat);
        addBox(cx, h - 0.35, zPos, doorW, 0.7, wallT, wallMat);
      } else {
        addBox(cx, h / 2, zPos, w, h, wallT, wallMat);
        addBox(cx, 2.0, zPos + (isNorth ? -wallT * 0.52 : wallT * 0.52), 1.5, 1.3, 0.12, windowGlassMat, false);
      }
    } else if (isWest || isEast) {
      const xPos = cx + (isWest ? -w / 2 : w / 2);
      if (side === doorSide) {
        const segD = (d - doorW) / 2;
        addBox(xPos, h / 2, cz - (doorW / 2 + segD / 2), wallT, h, segD, wallMat);
        addBox(xPos, h / 2, cz + (doorW / 2 + segD / 2), wallT, h, segD, wallMat);
        addBox(xPos, h - 0.35, cz, wallT, 0.7, doorW, wallMat);
      } else {
        addBox(xPos, h / 2, cz, wallT, h, d, wallMat);
        addBox(xPos + (isWest ? -wallT * 0.52 : wallT * 0.52), 2.0, cz, 0.12, 1.3, 1.5, windowGlassMat, false);
      }
    }
  };

  buildWallWithDoor("north");
  buildWallWithDoor("south");
  buildWallWithDoor("west");
  buildWallWithDoor("east");

  const porchDepth = 1.6;
  const porchZ =
    doorSide === "south" ? cz + d / 2 + porchDepth * 0.5 :
    doorSide === "north" ? cz - d / 2 - porchDepth * 0.5 : cz;
  const porchX =
    doorSide === "east" ? cx + w / 2 + porchDepth * 0.5 :
    doorSide === "west" ? cx - w / 2 - porchDepth * 0.5 : cx;

  if (doorSide === "south" || doorSide === "north") {
    addBox(cx, 3.25, porchZ, w + 0.4, 0.22, porchDepth, roofMat, false);
    addBox(cx - w * 0.42, 1.65, porchZ + (doorSide === "south" ? 0.6 : -0.6), 0.22, 3.3, 0.22, stoneMat);
    addBox(cx + w * 0.42, 1.65, porchZ + (doorSide === "south" ? 0.6 : -0.6), 0.22, 3.3, 0.22, stoneMat);
  } else {
    addBox(porchX, 3.25, cz, porchDepth, 0.22, d + 0.4, roofMat, false);
  }

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.7, 4),
    roofMat
  );
  roof.position.set(cx, h + 1.3, cz);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  scene.add(roof);

  const pt = new THREE.PointLight(lightColor, 2.35, 19);
  pt.position.set(cx, 3.1, cz);
  scene.add(pt);
  flickeringLights.push({ pt, seed: cx * 0.3 + cz * 0.7 });
}

function buildSeparateFarmhouses() {
  buildEnclosedFarmhouse({
    cx: -24, cz: -22, w: 12, d: 12,
    wallTex: makeTimberWallTex("#47291c", "#24130c"),
    roofHex: "#2a1614",
    doorSide: "south",
    lightColor: 0xffa452
  });

  buildEnclosedFarmhouse({
    cx: 24, cz: -22, w: 12, d: 12,
    wallTex: makeTimberWallTex("#6e1f1c", "#2d0d0c"),
    roofHex: "#1c1311",
    doorSide: "south",
    lightColor: 0xff8b3d
  });

  buildEnclosedFarmhouse({
    cx: -24, cz: 22, w: 12, d: 12,
    wallTex: makeTimberWallTex("#362b24", "#18120e"),
    roofHex: "#1f1a17",
    doorSide: "north",
    lightColor: 0xff9442
  });

  buildEnclosedFarmhouse({
    cx: 24, cz: 22, w: 12, d: 12,
    wallTex: makeTimberWallTex("#3f3023", "#1d150e"),
    roofHex: "#291913",
    doorSide: "north",
    lightColor: 0xffaa5c
  });

  buildEnclosedFarmhouse({
    cx: 0, cz: -38, w: 12, d: 12,
    wallTex: makeTimberWallTex("#3b2121", "#1c0d0d"),
    roofHex: "#380d12",
    doorSide: "south",
    lightColor: 0xff6b4a
  });
}

function build3DLeafyTree(tx, tz, scale = 1, seed = 0) {
  const tree = new THREE.Group();
  tree.position.set(tx, 0, tz);

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x2b1a10, roughness: 0.94 });
  const leafColors = [0x172b16, 0x1f381c, 0x112211];

  const trunkH = 4.6 * scale;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26 * scale, 0.48 * scale, trunkH, 8),
    barkMat
  );
  trunk.position.y = trunkH * 0.5;
  trunk.castShadow = true;
  tree.add(trunk);

  const branchAngles = [0.2, 2.2, 4.1];
  branchAngles.forEach((ang, bIdx) => {
    const branch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09 * scale, 0.18 * scale, 2.1 * scale, 6),
      barkMat
    );
    const bx = Math.cos(ang + seed) * 0.85 * scale;
    const bz = Math.sin(ang + seed) * 0.85 * scale;
    const by = (3.4 + bIdx * 0.45) * scale;
    branch.position.set(bx * 0.5, by, bz * 0.5);
    branch.rotation.z = -Math.cos(ang + seed) * 0.65;
    branch.rotation.x = Math.sin(ang + seed) * 0.65;
    branch.castShadow = true;
    tree.add(branch);

    const leafMat = new THREE.MeshStandardMaterial({
      color: leafColors[(bIdx + seed) % leafColors.length],
      roughness: 0.85
    });
    const leafCluster = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.45 * scale, 1),
      leafMat
    );
    leafCluster.scale.set(1.25, 0.85, 1.25);
    leafCluster.position.set(bx, by + 0.55 * scale, bz);
    leafCluster.castShadow = true;
    leafCluster.receiveShadow = true;
    tree.add(leafCluster);
  });

  for (let c = 0; c < 3; c++) {
    const crownLeafMat = new THREE.MeshStandardMaterial({
      color: leafColors[(c + seed + 1) % leafColors.length],
      roughness: 0.85
    });
    const crownCluster = new THREE.Mesh(
      new THREE.IcosahedronGeometry((1.65 - c * 0.25) * scale, 1),
      crownLeafMat
    );
    crownCluster.scale.set(1.3, 0.9, 1.3);
    crownCluster.position.set(
      Math.cos(c * 2.1 + seed) * 0.55 * scale,
      (4.8 + c * 0.75) * scale,
      Math.sin(c * 2.1 + seed) * 0.55 * scale
    );
    crownCluster.castShadow = true;
    tree.add(crownCluster);
  }

  scene.add(tree);
  colliders.push(
    new THREE.Box3(
      new THREE.Vector3(tx - 0.55 * scale, 0, tz - 0.55 * scale),
      new THREE.Vector3(tx + 0.55 * scale, 4.2 * scale, tz + 0.55 * scale)
    )
  );
}

function build3DTreesAndProps() {
  const hayMat = new THREE.MeshStandardMaterial({ color: 0x99732c, roughness: 0.92 });
  const crateMat = new THREE.MeshStandardMaterial({
    map: makeTimberWallTex("#4f3522", "#26180e"),
    roughness: 0.88
  });

  const treeCoords = [
    [-42, -38], [-12, -44], [12, -44], [42, -38],
    [-44, 0], [44, 0], [-42, 38], [42, 38],
    [-14, 34], [14, 34], [-38, -12], [38, -12]
  ];

  treeCoords.forEach(([tx, tz], i) => {
    build3DLeafyTree(tx, tz, 0.95 + (i % 3) * 0.14, i);
  });

  [[-6, -15], [6, -15], [-14, 8], [14, 8]].forEach(([hx, hz]) => {
    addBox(hx, 0.65, hz, 2.0, 1.3, 1.3, hayMat);
    addBox(hx + 0.35, 1.65, hz, 1.4, 0.75, 1.1, hayMat);
  });

  [[-8, 22], [8, 22], [-8, -22], [8, -22]].forEach(([cx, cz]) => {
    addBox(cx, 0.55, cz, 1.1, 1.1, 1.1, crateMat);
    addBox(cx + 1.15, 0.42, cz + 0.15, 0.85, 0.85, 0.85, crateMat);
  });
}

function buildRitualAltars() {
  ALTARS.forEach((al) => {
    const pedestal = addBox(
      al.pos.x, 1.0, al.pos.z, 1.4, 1.3, 1.4,
      new THREE.MeshStandardMaterial({ color: 0x292422, roughness: 0.78 })
    );

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd41928,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.68, 32), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(al.pos.x, 0.48, al.pos.z);
    scene.add(ring);

    const orbMat = new THREE.MeshBasicMaterial({ color: 0xff4538, wireframe: true });
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), orbMat);
    orb.position.set(al.pos.x, 2.15, al.pos.z);
    scene.add(orb);

    interactables.push({
      mesh: pedestal,
      ringMat,
      orbMat,
      orb,
      type: "altar",
      challenge: al,
      label: `[E] BANISH ${al.room}`
    });

    const clue = addBox(
      al.cluePos.x, 1.75, al.cluePos.z, 0.22, 1.25, 1.4,
      new THREE.MeshStandardMaterial({ color: 0xead5ad, emissive: 0x4a290c }),
      false,
      false,
      false
    );

    interactables.push({
      mesh: clue,
      type: "clue",
      challenge: al,
      label: `[E] READ ${al.clueTitle}`
    });
  });
}

// --- 5B. COMPLETELY INVISIBLE STALKING GHOST ---
function buildInvisibleStalkingGhost() {
  ghostGroup = new THREE.Group();
  ghostGroup.visible = false;
  ghostGroup.position.set(-18, 0, -10);
  scene.add(ghostGroup);
}

function resetGhostAfterScare() {
  ghostCooldown = 7.0;
  if (!ghostGroup) return;
  ghostGroup.visible = false;

  const angle = Math.random() * Math.PI * 2;
  const dist = 24 + Math.random() * 14;
  const gx = Math.max(-48, Math.min(48, player.pos.x + Math.cos(angle) * dist));
  const gz = Math.max(-48, Math.min(48, player.pos.z + Math.sin(angle) * dist));
  ghostGroup.position.set(gx, 0, gz);
}

function updateGhost(now, dt) {
  if (!ghostGroup) return;
  ghostGroup.visible = false;
  void now;

  if (ghostCooldown > 0) {
    ghostCooldown = Math.max(0, ghostCooldown - dt);
  }

  const dx = player.pos.x - ghostGroup.position.x;
  const dz = player.pos.z - ghostGroup.position.z;
  const dist = Math.hypot(dx, dz);

  const solvedCount = ALTARS.filter((a) => a.solved).length;
  const baseSpeed = 2.25 + solvedCount * 0.25;

  if (dist > 0.1) {
    ghostGroup.position.x += (dx / dist) * baseSpeed * dt;
    ghostGroup.position.z += (dz / dist) * baseSpeed * dt;
  }

  const vignette = document.getElementById("terror-vignette");
  const dreadEl = document.getElementById("hud-dread");

  if (dist < 10 && vignette) {
    const closeness = Math.max(0, Math.min(1, (10 - dist) / 8));
    vignette.style.opacity = Math.max(solvedCount * 0.08, closeness * 0.82).toFixed(2);
  }

  if (dreadEl) {
    if (dist < 5.5) dreadEl.textContent = "PRESENCE: BREATHING CLOSE";
    else if (dist < 12) dreadEl.textContent = "PRESENCE: NEARBY";
    else dreadEl.textContent = "PRESENCE: UNSEEN";
  }

  if (dist < 1.9 && ghostCooldown <= 0 && !jumpscareActive) {
    triggerSuddenJumpscare();
  }
}

// --- 6. GAME LOOP ---
let lastT = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastT) / 1000, 0.05);
  lastT = now;

  flickeringLights.forEach((f) => {
    f.pt.intensity = 1.9 + Math.sin(now * 0.014 + f.seed) * 0.25;
  });

  interactables.forEach((it) => {
    if (it.orb) {
      it.orb.rotation.y += dt * 1.4;
      it.orb.position.y = 2.15 + Math.sin(now * 0.004) * 0.1;
    }
  });

  if (!gameActive || modalOpen || cinematicActive) {
    renderer.render(scene, camera);
    return;
  }

  const sprint = keys["ShiftLeft"] && player.stamina > 5;
  const spd = sprint ? 6.6 : 4.1;

  const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  const dir = new THREE.Vector3();
  if (keys["KeyW"]) dir.add(fwd);
  if (keys["KeyS"]) dir.sub(fwd);
  if (keys["KeyD"]) dir.add(right);
  if (keys["KeyA"]) dir.sub(right);

  const moving = dir.lengthSq() > 0;
  if (moving) {
    dir.normalize().multiplyScalar(spd * dt);
    movePlayer(dir);

    sfx.stepTimer -= dt;
    if (sfx.stepTimer <= 0) {
      sfx.playFootstep(sprint);
      sfx.stepTimer = sprint ? 0.31 : 0.5;
    }
  }

  if (sprint && moving) {
    player.stamina = Math.max(0, player.stamina - dt * 24);
  } else {
    player.stamina = Math.min(100, player.stamina + dt * 15);
  }
  document.getElementById("stam-bar").style.width = `${player.stamina}%`;

  const bob = moving ? Math.sin(now * (sprint ? 0.016 : 0.01)) * 0.045 : 0;
  camera.position.set(player.pos.x, player.pos.y + bob, player.pos.z);
  camera.rotation.order = "YXZ";
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch;

  ambientFill.position.copy(camera.position);

  if (player.lanternOn && player.battery > 0) {
    player.battery = Math.max(0, player.battery - dt * 0.55);
    playerLantern.intensity = 4.8;
  } else {
    playerLantern.intensity = 0;
  }
  document.getElementById("bat-bar").style.width = `${player.battery}%`;

  const look = new THREE.Vector3(0, 0, -1).applyEuler(camera.rotation);
  playerLantern.position.copy(camera.position);
  playerLantern.target.position.copy(camera.position).add(look);

  updateGhost(now, dt);
  updateHUD();
  checkInteract();

  renderer.render(scene, camera);
}

function movePlayer(delta) {
  const r = 0.42;
  const nx = player.pos.x + delta.x;
  const bx = new THREE.Box3(
    new THREE.Vector3(nx - r, 0.2, player.pos.z - r),
    new THREE.Vector3(nx + r, 2.0, player.pos.z + r)
  );
  if (!colliders.some((c) => c.intersectsBox(bx))) player.pos.x = nx;

  const nz = player.pos.z + delta.z;
  const bz = new THREE.Box3(
    new THREE.Vector3(player.pos.x - r, 0.2, nz - r),
    new THREE.Vector3(player.pos.x + r, 2.0, nz + r)
  );
  if (!colliders.some((c) => c.intersectsBox(bz))) player.pos.z = nz;
}

function updateHUD() {
  const { x, z } = player.pos;
  let room = "FARMSTEAD YARD";

  if (Math.abs(x + 24) < 6.2 && Math.abs(z + 22) < 6.2) room = "HOUSE 01 // MAIN FARMHOUSE";
  else if (Math.abs(x - 24) < 6.2 && Math.abs(z + 22) < 6.2) room = "HOUSE 02 // RED HAY BARN";
  else if (Math.abs(x + 24) < 6.2 && Math.abs(z - 22) < 6.2) room = "HOUSE 03 // SMOKE SHED";
  else if (Math.abs(x - 24) < 6.2 && Math.abs(z - 22) < 6.2) room = "HOUSE 04 // GUEST COTTAGE";
  else if (Math.abs(x) < 6.2 && Math.abs(z + 38) < 6.2) room = "HOUSE 05 // RITUAL CHAPEL";

  document.getElementById("hud-room").textContent = room;
}

let currentTarget = null;
function checkInteract() {
  currentTarget = null;
  let best = 3.5;
  interactables.forEach((it) => {
    const d = player.pos.distanceTo(it.mesh.position);
    if (d < best) {
      best = d;
      currentTarget = it;
    }
  });
  const p = document.getElementById("interact-prompt");
  if (currentTarget) {
    p.textContent = currentTarget.label;
    p.classList.remove("hidden");
  } else {
    p.classList.add("hidden");
  }
}

// --- 6B. CAESAR SHIFT TOOLBOX LOGIC ---
function applyCaesarShift(text, shift) {
  return [...text]
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        const shifted = ((((code - 65 + shift) % 26) + 26) % 26) + 65;
        return String.fromCharCode(shifted);
      }
      return ch;
    })
    .join("");
}

function setCipherShift(shift) {
  currentCipherShift = shift;
  const label = document.getElementById("cipher-shift-label");
  const out = document.getElementById("cipher-output-word");
  if (label) {
    label.textContent = `SHIFT: ${shift > 0 ? `+${shift}` : shift}`;
  }
  if (out) {
    out.textContent = applyCaesarShift(currentCipherSource, shift);
  }
  document.querySelectorAll(".shift-btn").forEach((btn) => {
    const btnShift = Number(btn.getAttribute("data-shift"));
    btn.classList.toggle("active-shift", btnShift === shift);
  });
}

document.querySelectorAll(".shift-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.playClick();
    setCipherShift(Number(btn.getAttribute("data-shift")));
  });
});

document.getElementById("btn-use-cipher")?.addEventListener("click", () => {
  sfx.playClick();
  const input = document.getElementById("term-input");
  if (input) {
    input.value = applyCaesarShift(currentCipherSource, currentCipherShift);
    input.focus();
  }
});

// --- 7. MODALS & CONTROLS ---
function openClue(ch) {
  modalOpen = true;
  sfx.playClueRead();
  sfx.syncAudioState();
  document.exitPointerLock?.();
  document.getElementById("clue-tag").textContent = ch.room;
  document.getElementById("clue-title").textContent = ch.clueTitle;
  document.getElementById("clue-body").textContent = ch.clueBody;
  document.getElementById("clue-modal").classList.remove("hidden");
}

function openAltar(ch) {
  modalOpen = true;
  activeChallenge = ch;
  sfx.playClick();
  sfx.syncAudioState();
  document.exitPointerLock?.();
  document.getElementById("term-tag").textContent = ch.room;
  document.getElementById("term-title").textContent = ch.title;
  document.getElementById("term-question").textContent = ch.question;
  document.getElementById("term-input").value = "";
  document.getElementById("term-feedback").textContent = "";

  const toolbox = document.getElementById("cipher-toolbox");
  if (ch.hasShiftToolbox) {
    currentCipherSource = ch.cipherSource || "FXUVH";
    const srcEl = document.getElementById("cipher-source-word");
    if (srcEl) {
      srcEl.textContent = [...currentCipherSource].join(" ");
    }
    setCipherShift(0);
    toolbox?.classList.remove("hidden");
  } else {
    toolbox?.classList.add("hidden");
  }

  document.getElementById("terminal-modal").classList.remove("hidden");
  setTimeout(() => document.getElementById("term-input").focus(), 50);
}

function closeModals() {
  modalOpen = false;
  activeChallenge = null;
  document.getElementById("clue-modal").classList.add("hidden");
  document.getElementById("terminal-modal").classList.add("hidden");
  sfx.syncAudioState();
  if (gameActive) renderer.domElement.requestPointerLock?.();
}

document.getElementById("term-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeChallenge) return;
  const val = document.getElementById("term-input").value.trim().toUpperCase();
  const fb = document.getElementById("term-feedback");

  if (activeChallenge.answers.includes(val)) {
    activeChallenge.solved = true;
    fb.style.color = "#52ff9c";
    fb.textContent = "ALTAR BANISHED.";
    void sfx.playAltarBanish();

    const item = interactables.find((i) => i.type === "altar" && i.challenge.id === activeChallenge.id);
    if (item) {
      item.ringMat.color.setHex(0x33ff88);
      item.orbMat.color.setHex(0x33ff88);
    }

    const count = ALTARS.filter((c) => c.solved).length;
    document.getElementById("hud-nodes").textContent = `${count} / 5 ALTARS BANISHED`;

    setTimeout(() => {
      closeModals();
      if (count === 5) {
        document.getElementById("hud").classList.add("hidden");
        playEndingCinematic();
      }
    }, 900);
  } else {
    fb.style.color = "#ff293b";
    fb.textContent = "WRONG KEY — READ THE RELIC INSIDE THIS HOUSE!";
    sfx.playWrongKey();
    setTimeout(() => {
      closeModals();
      triggerSuddenJumpscare();
    }, 450);
  }
});

document.getElementById("btn-audio")?.addEventListener("click", async () => {
  await sfx.init();
  sfx.playClick();
});

document.getElementById("btn-start").addEventListener("click", async () => {
  gameActive = true;
  cinematicActive = false;
  await sfx.init();
  sfx.playClick();
  document.getElementById("title-screen").classList.add("hidden");
  document.getElementById("hud").classList.remove("hidden");
  renderer.domElement.requestPointerLock?.();
});

document.getElementById("btn-find").addEventListener("click", async () => {
  gameActive = false;
  await sfx.init();
  sfx.playClick();
  sfx.syncAudioState();
  document.getElementById("title-screen").classList.add("hidden");
  document.getElementById("find-page").classList.remove("hidden");
});

document.getElementById("btn-back").addEventListener("click", () => {
  sfx.playClick();
  document.getElementById("find-page").classList.add("hidden");
  document.getElementById("title-screen").classList.remove("hidden");
  sfx.syncAudioState();
});

document.getElementById("btn-end-coven")?.addEventListener("click", () => {
  sfx.playClick();
  const cinematicModal = document.getElementById("ending-cinematic-modal");
  const cinematicVideo = document.getElementById("ending-cinematic-video");
  cinematicVideo?.pause();
  cinematicModal?.classList.add("hidden");

  cinematicActive = false;
  gameActive = false;
  sfx.syncAudioState();
  document.getElementById("find-page").classList.remove("hidden");
});

document.getElementById("btn-end-return")?.addEventListener("click", () => {
  sfx.playClick();
  const cinematicModal = document.getElementById("ending-cinematic-modal");
  const cinematicVideo = document.getElementById("ending-cinematic-video");
  cinematicVideo?.pause();
  cinematicModal?.classList.add("hidden");

  cinematicActive = false;
  gameActive = false;
  resetGameForReplay();
  document.getElementById("title-screen").classList.remove("hidden");
  sfx.syncAudioState();
});

document.getElementById("btn-close-clue").addEventListener("click", () => {
  sfx.playClick();
  closeModals();
});
document.getElementById("btn-close-term").addEventListener("click", () => {
  sfx.playClick();
  closeModals();
});

window.addEventListener("keydown", (e) => {
  keys[e.code] = true;
  if (e.code === "Escape" && modalOpen) closeModals();
  if (!gameActive || modalOpen || cinematicActive) return;

  if (e.code === "KeyF") {
    player.lanternOn = !player.lanternOn;
    sfx.playClick();
  }

  if (e.code === "KeyJ") {
    triggerSuddenJumpscare();
  }

  if (e.code === "KeyE" && currentTarget) {
    if (currentTarget.type === "clue") openClue(currentTarget.challenge);
    else if (currentTarget.type === "altar") openAltar(currentTarget.challenge);
  }

  if (e.code === "KeyH") {
    gameActive = false;
    sfx.syncAudioState();
    document.exitPointerLock?.();
    document.getElementById("hud").classList.add("hidden");
    document.getElementById("find-page").classList.remove("hidden");
  }
});

window.addEventListener("keyup", (e) => (keys[e.code] = false));

window.addEventListener("mousemove", (e) => {
  if (!gameActive || modalOpen || cinematicActive || document.pointerLockElement !== renderer.domElement) return;
  player.yaw -= e.movementX * 0.0022;
  player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch - e.movementY * 0.0022));
});

window.addEventListener("click", () => {
  if (gameActive && !modalOpen && !cinematicActive && document.pointerLockElement !== renderer.domElement) {
    renderer.domElement.requestPointerLock?.();
  }
});

window.addEventListener("resize", () => {
  if (!camera || !renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

initTitleBackgroundVideo();
init3D();
requestAnimationFrame(animate);