/**
 * CASE ZERO — CCTV Surveillance & Tactical Radar Simulation
 * Simulates multi-camera canvas feeds with thermal/night-vision, scanlines, glitches, and motion detection.
 */

class TacticalCCTVEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.currentCam = 1;
    this.mode = 'night-vision'; // 'night-vision', 'thermal', 'monochrome'
    this.glitchIntensity = 0.05;
    this.particles = [];
    this.laserPos = 0;
    this.radarAngle = 0;
    this.shadowX = 100;
    this.shadowDir = 1;
    this.alertActive = false;

    this.initCanvasSize();
    this.initParticles();
    this.bindEvents();
    this.startRenderLoop();
  }

  initCanvasSize() {
    this.canvas.width = this.canvas.parentElement.clientWidth || 500;
    this.canvas.height = 280;
    window.addEventListener('resize', () => {
      if (this.canvas.parentElement) {
        this.canvas.width = this.canvas.parentElement.clientWidth;
        this.canvas.height = 280;
      }
    });
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }

  bindEvents() {
    const camButtons = document.querySelectorAll('.cctv-btn-channel');
    camButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const camId = parseInt(btn.dataset.cam, 10);
        this.switchCamera(camId);
        camButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (window.tacticalAudio) window.tacticalAudio.playRadioStatic(0.15);
      });
    });

    const modeButtons = document.querySelectorAll('.cctv-mode-btn');
    modeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.mode;
        modeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (window.tacticalAudio) window.tacticalAudio.playClick();
      });
    });
  }

  switchCamera(camId) {
    this.currentCam = camId;
    this.glitchIntensity = 0.8; // Burst of static on switch
    setTimeout(() => { this.glitchIntensity = 0.05; }, 250);

    const labels = {
      1: 'CAM 01 // SUB-LEVEL 04 CRYO LAB',
      2: 'CAM 02 // BIO-CONTAINMENT CHAMBER',
      3: 'CAM 03 // FACILITY PERIMETER WEST',
      4: 'CAM 04 // MAINFRAME SERVER CORE'
    };

    const labelElem = document.getElementById('cctv-cam-label');
    if (labelElem) labelElem.textContent = labels[camId] || `CAM 0${camId}`;
  }

  triggerMotionAlert() {
    this.alertActive = true;
    if (window.tacticalAudio) window.tacticalAudio.playAlarm();
    setTimeout(() => { this.alertActive = false; }, 3000);
  }

  startRenderLoop() {
    const render = () => {
      this.drawFeed();
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }

  drawFeed() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;

    // Base background
    ctx.fillStyle = '#05080c';
    ctx.fillRect(0, 0, w, h);

    // Draw scene based on active camera
    if (this.currentCam === 1) {
      this.drawCryoLab(ctx, w, h);
    } else if (this.currentCam === 2) {
      this.drawBioChamber(ctx, w, h);
    } else if (this.currentCam === 3) {
      this.drawPerimeter(ctx, w, h);
    } else {
      this.drawServerCore(ctx, w, h);
    }

    // Apply Surveillance Mode Grading
    this.applyColorFilter(ctx, w, h);

    // Draw Grain & Glitch
    this.drawNoiseAndGlitch(ctx, w, h);

    // Draw Scanlines
    this.drawScanlines(ctx, w, h);

    // Draw Tactical CCTV HUD
    this.drawHud(ctx, w, h);
  }

  drawCryoLab(ctx, w, h) {
    // Laboratory Floor & Cryo Pods
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, h * 0.65, w, h * 0.35);

    // Cryo Pods
    for (let i = 0; i < 3; i++) {
      const px = w * 0.2 + i * (w * 0.28);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px, h * 0.25, w * 0.18, h * 0.45);

      // Glass Tube Glow
      ctx.fillStyle = (i === 1) ? 'rgba(255, 0, 85, 0.4)' : 'rgba(0, 240, 255, 0.35)';
      ctx.fillRect(px + 6, h * 0.32, w * 0.18 - 12, h * 0.32);

      // Status LED
      ctx.fillStyle = (i === 1) ? '#ff0055' : '#00ff66';
      ctx.beginPath();
      ctx.arc(px + (w * 0.09), h * 0.28, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Moving Shadow Figure (Simulating anomaly)
    this.shadowX += 0.8 * this.shadowDir;
    if (this.shadowX > w * 0.75 || this.shadowX < w * 0.15) this.shadowDir *= -1;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(this.shadowX, h * 0.62, 14, 38, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawBioChamber(ctx, w, h) {
    // Containment chamber broken glass and red alarm strobe
    const time = Date.now() * 0.003;
    const strobe = (Math.sin(time) + 1) / 2;

    ctx.fillStyle = `rgba(255, 0, 85, ${0.1 + strobe * 0.25})`;
    ctx.fillRect(0, 0, w, h);

    // Broken Chamber Outline
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.strokeRect(w * 0.3, h * 0.2, w * 0.4, h * 0.55);

    // Biohazard Symbol / Warning
    ctx.fillStyle = '#ff0055';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('CRITICAL BREACH // SUBJECT MISSING', w * 0.32, h * 0.48);

    // Floating Bio Spores / Particles
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.fillStyle = `rgba(255, 0, 85, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  drawPerimeter(ctx, w, h) {
    // Dark sky with sweeping searchlight
    this.radarAngle += 0.02;
    const lightX = w * 0.5 + Math.cos(this.radarAngle) * (w * 0.4);

    const grad = ctx.createRadialGradient(lightX, h * 0.4, 10, lightX, h * 0.4, 120);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    grad.addColorStop(1, 'transparent');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Fence lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 18) {
      ctx.beginPath();
      ctx.moveTo(x, h * 0.45);
      ctx.lineTo(x + 10, h * 0.95);
      ctx.stroke();
    }
  }

  drawServerCore(ctx, w, h) {
    // Server racks with animated LED traffic
    const rackWidth = w / 6;
    for (let i = 0; i < 6; i++) {
      const rx = i * rackWidth + 6;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(rx, h * 0.15, rackWidth - 12, h * 0.75);

      // Blinking LEDs
      for (let row = 0; row < 12; row++) {
        const isBlinking = Math.random() > 0.4;
        ctx.fillStyle = isBlinking ? '#00ff66' : '#ffb703';
        ctx.fillRect(rx + 6, h * 0.2 + row * 14, 4, 4);
        ctx.fillStyle = isBlinking ? '#00f0ff' : '#334155';
        ctx.fillRect(rx + 14, h * 0.2 + row * 14, 4, 4);
      }
    }

    // Laser Security Grid Sweep
    this.laserPos = (this.laserPos + 2) % h;
    ctx.strokeStyle = 'rgba(255, 0, 85, 0.8)';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff0055';
    ctx.beginPath();
    ctx.moveTo(0, this.laserPos);
    ctx.lineTo(w, this.laserPos);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  applyColorFilter(ctx, w, h) {
    ctx.save();
    if (this.mode === 'night-vision') {
      ctx.fillStyle = 'rgba(0, 255, 102, 0.12)';
      ctx.fillRect(0, 0, w, h);
    } else if (this.mode === 'thermal') {
      ctx.fillStyle = 'rgba(255, 100, 0, 0.15)';
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  drawNoiseAndGlitch(ctx, w, h) {
    // Random glitch bars
    if (Math.random() < this.glitchIntensity) {
      const barH = Math.random() * 20 + 5;
      const barY = Math.random() * (h - barH);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.fillRect(0, barY, w, barH);
    }
  }

  drawScanlines(ctx, w, h) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    for (let y = 0; y < h; y += 4) {
      ctx.fillRect(0, y, w, 1.5);
    }
  }

  drawHud(ctx, w, h) {
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00ff66';

    // Top left REC indicator
    const blink = Math.floor(Date.now() / 600) % 2 === 0;
    if (blink) {
      ctx.fillStyle = '#ff0055';
      ctx.beginPath();
      ctx.arc(18, 20, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillText('REC ● LIVE', 30, 24);

    // Top Right Timecode
    const now = new Date();
    const timeStr = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    ctx.fillText(timeStr, w - 190, 24);

    // Center Crosshair
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 15, h / 2);
    ctx.lineTo(w / 2 + 15, h / 2);
    ctx.moveTo(w / 2, h / 2 - 15);
    ctx.lineTo(w / 2, h / 2 + 15);
    ctx.stroke();

    // Motion Alert Banner if active
    if (this.alertActive) {
      ctx.fillStyle = 'rgba(255, 0, 85, 0.85)';
      ctx.fillRect(w * 0.25, h * 0.4, w * 0.5, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px "Orbitron", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('⚠ MOTION ANOMALY DETECTED ⚠', w / 2, h * 0.4 + 20);
      ctx.textAlign = 'left';
    }
  }
}

// Facility Sector Map Interactivity
function initSectorMap() {
  const sectors = document.querySelectorAll('.sector-node');
  const infoTitle = document.getElementById('sector-info-title');
  const infoStatus = document.getElementById('sector-info-status');
  const infoDetails = document.getElementById('sector-info-details');

  const sectorData = {
    'sector-a': {
      title: 'SECTOR A // RESEARCH & BIO-LABS',
      status: 'CRITICAL BREACH (DEFCON 1)',
      details: 'Cryo storage vault 03 ruptured. Cryogenic coolant leak detected. Biological specimen Zero absent from containment pod.'
    },
    'sector-b': {
      title: 'SECTOR B // REACTOR CORE & POWER',
      status: 'UNSTABLE (64% OUTPUT)',
      details: 'Auxiliary backup generators running on 3/4 turbines. Magnetic dampener field fluctuating.'
    },
    'sector-c': {
      title: 'SECTOR C // COMMAND & MAINFRAME',
      status: 'SECURE / ENCRYPTED',
      details: 'Mainframe terminal accessible. Sub-level clearance code required for archive decryption.'
    },
    'sector-d': {
      title: 'SECTOR D // PERIMETER GATES & QUARANTINE',
      status: 'LOCKDOWN ACTIVE',
      details: 'Automated sentry turrets armed. Emergency blast doors sealed. Evacuation protocol suspended.'
    }
  };

  sectors.forEach(node => {
    node.addEventListener('click', () => {
      const sectorKey = node.dataset.sector;
      if (sectorData[sectorKey]) {
        if (infoTitle) infoTitle.textContent = sectorData[sectorKey].title;
        if (infoStatus) infoStatus.textContent = sectorData[sectorKey].status;
        if (infoDetails) infoDetails.textContent = sectorData[sectorKey].details;

        sectors.forEach(s => s.setAttribute('stroke', '#00f0ff'));
        node.setAttribute('stroke', '#ff0055');
        if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
      }
    });
  });
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.tacticalCCTV = new TacticalCCTVEngine('cctv-canvas');
  initSectorMap();
});
