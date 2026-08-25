/**
 * CASE ZERO — Main Application Controller
 * Handles UI interactions, themes, DEFCON states, audio log player, suspect dossiers, and verdict solver.
 */

document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initThemeSwitcher();
  initDefconControls();
  initCrtToggle();
  initAudioToggle();
  initRedactedElements();
  initSuspectFiltering();
  initFingerprintScanner();
  initAudioLogPlayer();
  initVerdictSolver();
  initSmoothScroll();
});

/* ==========================================================================
   1. LIVE UTC TACTICAL CLOCK & SYSTEM UPTIME
   ========================================================================== */
function initClock() {
  const clockEl = document.getElementById('utc-clock');
  const timerEl = document.getElementById('quarantine-timer');

  const updateTimes = () => {
    const now = new Date();
    const isoStr = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    if (clockEl) clockEl.textContent = isoStr;

    // Quarantine elapsed counter
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 42, 2, 41, 9);
    const diff = Math.floor((now - start) / 1000);
    const days = Math.floor(diff / 86400);
    const hrs = Math.floor((diff % 86400) / 3600);
    const mins = Math.floor((diff % 3600) / 60);
    const secs = diff % 60;
    if (timerEl) {
      timerEl.textContent = `${days}D ${hrs.toString().padStart(2, '0')}H ${mins.toString().padStart(2, '0')}M ${secs.toString().padStart(2, '0')}S`;
    }
  };

  updateTimes();
  setInterval(updateTimes, 1000);
}

/* ==========================================================================
   2. THEME SWITCHER (CYAN, AMBER, CRIMSON, GREEN)
   ========================================================================== */
function initThemeSwitcher() {
  const themeBtns = document.querySelectorAll('.theme-btn');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      document.body.setAttribute('data-theme', theme);
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (window.tacticalAudio) window.tacticalAudio.playClick();
    });
  });
}

/* ==========================================================================
   3. DEFCON THREAT LEVEL CONTROLLER
   ========================================================================== */
function initDefconControls() {
  const defconBtns = document.querySelectorAll('.defcon-btn');
  const threatDisplay = document.getElementById('threat-level-text');
  const threatBadge = document.getElementById('threat-badge');

  defconBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const level = btn.dataset.level;
      defconBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (level === '1') {
        if (threatDisplay) threatDisplay.textContent = 'DEFCON 1 // MAXIMUM CASUALTY RISK';
        if (threatBadge) {
          threatBadge.textContent = 'DEFCON 1';
          threatBadge.className = 'badge bg-danger text-uppercase font-mono px-3 py-2';
        }
        if (window.tacticalAudio) window.tacticalAudio.playAlarm();
      } else if (level === '2') {
        if (threatDisplay) threatDisplay.textContent = 'DEFCON 2 // ARMED QUARANTINE CONTAINMENT';
        if (threatBadge) {
          threatBadge.textContent = 'DEFCON 2';
          threatBadge.className = 'badge bg-warning text-dark text-uppercase font-mono px-3 py-2';
        }
        if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
      } else {
        if (threatDisplay) threatDisplay.textContent = 'DEFCON 3 // SYSTEM STANDBY & PATROL';
        if (threatBadge) {
          threatBadge.textContent = 'DEFCON 3';
          threatBadge.className = 'badge bg-info text-dark text-uppercase font-mono px-3 py-2';
        }
        if (window.tacticalAudio) window.tacticalAudio.playClick();
      }
    });
  });
}

/* ==========================================================================
   4. CRT SCANLINES OVERLAY TOGGLE
   ========================================================================== */
function initCrtToggle() {
  const crtBtn = document.getElementById('toggle-crt');
  const overlay = document.querySelector('.scanlines-overlay');

  if (crtBtn && overlay) {
    crtBtn.addEventListener('click', () => {
      overlay.classList.toggle('disabled');
      crtBtn.classList.toggle('btn-tactical-solid');
      if (window.tacticalAudio) window.tacticalAudio.playClick();
    });
  }
}

/* ==========================================================================
   5. AUDIO SOUNDSCAPE & SFX TOGGLE
   ========================================================================== */
function initAudioToggle() {
  const audioBtn = document.getElementById('toggle-audio');
  const audioIcon = document.getElementById('audio-icon');
  const audioStatus = document.getElementById('audio-status');

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      if (window.tacticalAudio) {
        const isMuted = !window.tacticalAudio.toggleMute();
        if (!isMuted) {
          audioBtn.classList.add('btn-tactical-solid');
          if (audioIcon) audioIcon.className = 'bi bi-volume-up-fill me-1';
          if (audioStatus) audioStatus.textContent = 'AUDIO: ON';
        } else {
          audioBtn.classList.remove('btn-tactical-solid');
          if (audioIcon) audioIcon.className = 'bi bi-volume-mute-fill me-1';
          if (audioStatus) audioStatus.textContent = 'AUDIO: MUTED';
        }
      }
    });
  }
}

/* ==========================================================================
   6. INTERACTIVE REDACTED TEXT REVEAL
   ========================================================================== */
function initRedactedElements() {
  const redactedSpans = document.querySelectorAll('.redacted');
  redactedSpans.forEach(el => {
    el.addEventListener('click', () => {
      el.classList.toggle('revealed');
      if (window.tacticalAudio) window.tacticalAudio.playClick();
    });
  });
}

/* ==========================================================================
   7. SUSPECTS DOSSIER FILTERING
   ========================================================================== */
function initSuspectFiltering() {
  const filterBtns = document.querySelectorAll('.suspect-filter-btn');
  const cards = document.querySelectorAll('.suspect-card-col');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const role = btn.dataset.role;

      cards.forEach(card => {
        if (role === 'all' || card.dataset.role === role) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
      if (window.tacticalAudio) window.tacticalAudio.playClick();
    });
  });
}

/* ==========================================================================
   8. FINGERPRINT SCANNER & DOSSIER UNLOCK MODAL
   ========================================================================== */
function initFingerprintScanner() {
  const scanner = document.getElementById('fingerprint-scanner');
  const scanStatus = document.getElementById('fingerprint-status');
  const unlockContent = document.getElementById('suspect-classified-info');
  const modalTitle = document.getElementById('suspect-modal-title');
  let activeSuspect = 'reyes';

  const suspectProfiles = {
    vance: {
      name: 'DR. ARIS VANCE // CHIEF GENETICIST',
      financial: 'Zero irregular transactions. Recorded multiple ethics complaints regarding biological weaponization.',
      interrogation: '"I warned the board that Specimen Zero was sentient. Someone deliberately disabled the neural inhibitors."',
      clearance: 'LEVEL 4 (BIO-RESEARCH)'
    },
    reyes: {
      name: 'MARCUS REYES // HEAD OF SECURITY',
      financial: '5,000,000 USDT offshore crypto transfer received 48h prior to facility blackout from shell syndicate.',
      interrogation: '"I had no choice. They said the Aegis strain was already sold and the extraction team was waiting at Gate 4..."',
      clearance: 'LEVEL 5 (MASTER OVERRIDE)'
    },
    rostova: {
      name: 'DR. ELENA ROSTOVA // CONTAINMENT LEAD',
      financial: 'Regular government research stipend. Initiated emergency bunker quarantine protocol.',
      interrogation: '"I managed to seal myself in Sector C before the aerosolized cloud reached the primary air filters. Liquid nitrogen stops it."',
      clearance: 'LEVEL 4 (HAZMAT)'
    },
    voss: {
      name: 'KAELEN VOSS // SYSTEMS ENGINEER',
      financial: 'Minor cryptocurrency trades. Flagged anomalous power draw in Sector A cryo chamber 10 minutes before breach.',
      interrogation: '"I saw someone with Marcus\'s credentials overriding the ventilation dampers from the sub-level terminal."',
      clearance: 'LEVEL 3 (INFRASTRUCTURE)'
    }
  };

  // Listen to suspect button clicks to prep modal
  document.querySelectorAll('[data-bs-target="#suspectModal"]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeSuspect = btn.dataset.suspect || 'reyes';
      if (scanStatus) scanStatus.innerHTML = '<span class="text-info">Click scanner to simulate biometric authentication</span>';
      if (unlockContent) unlockContent.classList.add('d-none');
      if (modalTitle) modalTitle.innerHTML = `<i class="bi bi-shield-shaded me-1"></i> BIOMETRIC LOCK // ${activeSuspect.toUpperCase()}`;
    });
  });

  if (scanner) {
    scanner.addEventListener('click', () => {
      if (scanStatus) scanStatus.innerHTML = '<span class="text-warning">BIOMETRIC SCANNING IN PROGRESS...</span>';
      if (window.tacticalAudio) window.tacticalAudio.playRadioStatic(0.3);

      setTimeout(() => {
        const prof = suspectProfiles[activeSuspect] || suspectProfiles.reyes;
        if (scanStatus) scanStatus.innerHTML = `<span class="text-success fw-bold">✔ BIOMETRIC VERIFIED: ${prof.clearance}</span>`;
        if (unlockContent) {
          unlockContent.innerHTML = `
            <h6 class="font-display text-warning mb-2">${prof.name}</h6>
            <p class="text-light mb-2"><strong>Financial & Communications Intercepts:</strong><br>${prof.financial}</p>
            <p class="text-light mb-0"><strong>Interrogation / Debrief Record:</strong><br><em>${prof.interrogation}</em></p>
          `;
          unlockContent.classList.remove('d-none');
        }
        if (window.tacticalAudio) window.tacticalAudio.playSuccess();
      }, 1100);
    });
  }
}

/* ==========================================================================
   9. AUDIO LOG PLAYER & WAVEFORM VISUALIZER
   ========================================================================== */
function initAudioLogPlayer() {
  const playBtn = document.getElementById('audiolog-play-btn');
  const canvas = document.getElementById('audiolog-waveform');
  const transcriptEl = document.getElementById('audiolog-transcript');
  const selectLog = document.getElementById('audiolog-selector');

  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let isPlaying = false;
  let animId = null;

  canvas.width = canvas.parentElement.clientWidth || 400;
  canvas.height = 60;

  const logs = {
    '1': {
      title: 'AUDIO LOG #01: "Breach in Cryo Pod 0"',
      speaker: 'DR. ARIS VANCE (02:39 UTC)',
      text: '<em>[Loud alarm klaxons]</em> "The neural inhibitors failed! It\'s reacting to the atmospheric pressure! Marcus, seal the secondary bulkheads NOW! If the aerosolized strain hits the central HVAC, we are all dead—" <em>[Static burst & scream]</em>'
    },
    '2': {
      title: 'AUDIO LOG #02: "Facility Blackout"',
      speaker: 'SECURITY CHIEF REYES (02:44 UTC)',
      text: '"Command, this is Reyes. Sub-level 4 is compromised. Primary backup power severed. We are initiating emergency protocol Aegis. I have secured the primary sample cooler. Requesting extraction at Gate 4."'
    },
    '3': {
      title: 'AUDIO LOG #03: "Survivor Transmission"',
      speaker: 'DR. ELENA ROSTOVA (03:12 UTC)',
      text: '"Anyone on this frequency... do not send rescue teams into Sector A. The biomass is mutating hosts within 180 seconds. Cryo freezing is the only countermeasure. I repeat, use liquid nitrogen..."'
    }
  };

  const drawStaticWaveform = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x += 4) {
      const h = Math.sin(x * 0.05) * 8 + (Math.random() * 4);
      ctx.moveTo(x, canvas.height / 2 - h);
      ctx.lineTo(x, canvas.height / 2 + h);
    }
    ctx.stroke();
  };

  const drawLiveWaveform = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#00ff66';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x += 4) {
      const h = Math.random() * (canvas.height * 0.42);
      ctx.moveTo(x, canvas.height / 2 - h);
      ctx.lineTo(x, canvas.height / 2 + h);
    }
    ctx.stroke();
    if (isPlaying) animId = requestAnimationFrame(drawLiveWaveform);
  };

  drawStaticWaveform();

  if (selectLog) {
    selectLog.addEventListener('change', () => {
      const log = logs[selectLog.value];
      if (log && transcriptEl) {
        transcriptEl.innerHTML = `<strong>${log.title} [${log.speaker}]:</strong><br>${log.text}`;
      }
      if (window.tacticalAudio) window.tacticalAudio.playClick();
    });
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (!isPlaying) {
        isPlaying = true;
        playBtn.innerHTML = '<i class="bi bi-pause-fill me-1"></i> PAUSE STREAM';
        playBtn.classList.add('btn-tactical-crimson');
        drawLiveWaveform();

        if (window.tacticalAudio) {
          window.tacticalAudio.playSimulatedAudioLog(selectLog ? selectLog.value : 1, () => {
            isPlaying = false;
            playBtn.innerHTML = '<i class="bi bi-play-fill me-1"></i> PLAY BLACKBOX LOG';
            playBtn.classList.remove('btn-tactical-crimson');
            cancelAnimationFrame(animId);
            drawStaticWaveform();
          });
        }
      } else {
        isPlaying = false;
        playBtn.innerHTML = '<i class="bi bi-play-fill me-1"></i> PLAY BLACKBOX LOG';
        playBtn.classList.remove('btn-tactical-crimson');
        cancelAnimationFrame(animId);
        drawStaticWaveform();
      }
    });
  }
}

/* ==========================================================================
   10. CASE VERDICT DEDUCTION SOLVER & CERTIFICATE GENERATOR
   ========================================================================== */
function initVerdictSolver() {
  const verdictForm = document.getElementById('verdict-form');
  const resultBox = document.getElementById('verdict-result');
  const certModalEl = document.getElementById('certificateModal');

  if (verdictForm) {
    verdictForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const suspect = document.getElementById('verdict-suspect').value;
      const vector = document.getElementById('verdict-vector').value;
      const location = document.getElementById('verdict-location').value;
      const motive = document.getElementById('verdict-motive').value;
      const agentName = document.getElementById('verdict-agent-name').value || 'OPERATIVE ZERO';

      // Correct Solution:
      // Suspect: marcus_reyes
      // Vector: airborne_hvac
      // Location: sector_a_cryo
      // Motive: corporate_bounty
      const isCorrect = (suspect === 'marcus_reyes' && vector === 'airborne_hvac' && location === 'sector_a_cryo' && motive === 'corporate_bounty');

      if (isCorrect) {
        if (resultBox) {
          resultBox.innerHTML = `
            <div class="alert alert-success bg-dark border-success text-success p-3">
              <h5 class="font-display fw-bold mb-1">✔ CASE ZERO SOLVED: ACCURATE DEDUCTION</h5>
              <p class="mb-2 font-mono small">You have successfully identified the conspirator (Marcus Reyes), the vector (HVAC Airborne Release), and the origin (Sector A Cryo Pod). Containment purge initiated.</p>
              <button class="btn btn-tactical-solid btn-sm mt-1" id="btn-view-cert">
                <i class="bi bi-award-fill me-1"></i> VIEW & PRINT CLEARANCE CERTIFICATE
              </button>
            </div>
          `;
        }
        if (window.tacticalAudio) window.tacticalAudio.playSuccess();

        // Update Certificate Modal content
        const certAgent = document.getElementById('cert-agent-name');
        const certDate = document.getElementById('cert-issue-date');
        if (certAgent) certAgent.textContent = agentName.toUpperCase();
        if (certDate) certDate.textContent = new Date().toISOString().substring(0, 10);

        const viewCertBtn = document.getElementById('btn-view-cert');
        if (viewCertBtn && certModalEl && window.bootstrap) {
          viewCertBtn.addEventListener('click', () => {
            const modal = bootstrap.Modal.getOrCreateInstance(certModalEl);
            modal.show();
          });
        }
      } else {
        if (resultBox) {
          resultBox.innerHTML = `
            <div class="alert alert-danger bg-dark border-danger text-danger p-3">
              <h5 class="font-display fw-bold mb-1">✖ INCONCLUSIVE OR INCORRECT HYPOTHESIS</h5>
              <p class="mb-0 font-mono small">Your submitted evidence does not align with the decrypted blackbox records and forensic telemetry. Re-examine the Evidence Board and Terminal logs.</p>
            </div>
          `;
        }
        if (window.tacticalAudio) window.tacticalAudio.playError();
      }
    });
  }

  // Print Certificate Button
  const printBtn = document.getElementById('btn-print-certificate');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   11. SMOOTH SCROLLING FOR TACTICAL NAVIGATION
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.tacticalAudio) window.tacticalAudio.playClick();
      }
    });
  });
}
