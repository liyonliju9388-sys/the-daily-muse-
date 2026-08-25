/**
 * CASE ZERO — Interactive Evidence Board & Forensic Pinboard Engine
 * Handles draggable cards, dynamic red thread yarn connections, and clue inspection modals.
 */

class EvidenceBoardEngine {
  constructor(boardId, canvasId) {
    this.board = document.getElementById(boardId);
    this.canvas = document.getElementById(canvasId);
    if (!this.board || !this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.cards = [];
    this.connections = [
      { from: 'ev-1', to: 'ev-4', color: '#ff0055' },
      { from: 'ev-2', to: 'ev-5', color: '#00f0ff' },
      { from: 'ev-3', to: 'ev-1', color: '#ffb703' },
      { from: 'ev-7', to: 'ev-5', color: '#ff0055' },
      { from: 'ev-6', to: 'ev-2', color: '#00ff66' }
    ];

    this.draggedCard = null;
    this.offset = { x: 0, y: 0 };

    this.initCanvas();
    this.initCards();
    this.bindEvents();
    this.drawConnections();
  }

  initCanvas() {
    this.resizeCanvas();
    window.addEventListener('resize', () => {
      this.resizeCanvas();
      this.drawConnections();
    });
  }

  resizeCanvas() {
    this.canvas.width = this.board.clientWidth;
    this.canvas.height = this.board.clientHeight;
  }

  initCards() {
    this.cards = Array.from(this.board.querySelectorAll('.evidence-card'));
    
    // Default relative positions for cards
    const initialPositions = [
      { id: 'ev-1', x: 40, y: 40 },
      { id: 'ev-2', x: 300, y: 30 },
      { id: 'ev-3', x: 570, y: 60 },
      { id: 'ev-4', x: 80, y: 330 },
      { id: 'ev-5', x: 340, y: 340 },
      { id: 'ev-6', x: 620, y: 320 },
      { id: 'ev-7', x: 840, y: 180 }
    ];

    const boardW = this.board.clientWidth;
    const boardH = this.board.clientHeight;

    initialPositions.forEach(pos => {
      const card = document.getElementById(pos.id);
      if (card) {
        // Scale positions for smaller screens
        let targetX = Math.min(pos.x, boardW - 240);
        let targetY = Math.min(pos.y, boardH - 180);
        if (targetX < 10) targetX = 10;
        if (targetY < 10) targetY = 10;

        card.style.left = `${targetX}px`;
        card.style.top = `${targetY}px`;
      }
    });
  }

  bindEvents() {
    this.cards.forEach(card => {
      // Dragging logic
      const startDrag = (e) => {
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        
        this.draggedCard = card;
        const rect = card.getBoundingClientRect();
        this.offset.x = clientX - rect.left;
        this.offset.y = clientY - rect.top;

        // Bring to front
        this.cards.forEach(c => c.style.zIndex = '2');
        card.style.zIndex = '10';

        if (window.tacticalAudio) window.tacticalAudio.playClick();
      };

      card.addEventListener('mousedown', startDrag);
      card.addEventListener('touchstart', startDrag, { passive: true });

      // Click to inspect
      const inspectBtn = card.querySelector('.btn-inspect');
      if (inspectBtn) {
        inspectBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openInspectionModal(card.dataset.evidenceId);
        });
      }
    });

    // Global move and release
    const moveDrag = (e) => {
      if (!this.draggedCard) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);

      const boardRect = this.board.getBoundingClientRect();
      let x = clientX - boardRect.left - this.offset.x;
      let y = clientY - boardRect.top - this.offset.y;

      // Restrict within board boundary
      x = Math.max(5, Math.min(x, this.board.clientWidth - this.draggedCard.offsetWidth - 5));
      y = Math.max(5, Math.min(y, this.board.clientHeight - this.draggedCard.offsetHeight - 5));

      this.draggedCard.style.left = `${x}px`;
      this.draggedCard.style.top = `${y}px`;

      this.drawConnections();
    };

    const stopDrag = () => {
      this.draggedCard = null;
    };

    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('touchmove', moveDrag, { passive: true });
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);

    // Tag filtering
    const filterButtons = document.querySelectorAll('.evidence-filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        this.cards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
        this.drawConnections();
        if (window.tacticalAudio) window.tacticalAudio.playClick();
      });
    });
  }

  drawConnections() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.connections.forEach(conn => {
      const fromEl = document.getElementById(conn.from);
      const toEl = document.getElementById(conn.to);

      if (!fromEl || !toEl) return;
      if (fromEl.style.display === 'none' || toEl.style.display === 'none') return;

      const boardRect = this.board.getBoundingClientRect();
      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();

      // Pin center position
      const x1 = fromRect.left - boardRect.left + fromRect.width / 2;
      const y1 = fromRect.top - boardRect.top + 10;
      const x2 = toRect.left - boardRect.left + toRect.width / 2;
      const y2 = toRect.top - boardRect.top + 10;

      // Draw sagging yarn line with subtle curve
      this.ctx.save();
      this.ctx.strokeStyle = conn.color;
      this.ctx.lineWidth = 2;
      this.ctx.shadowBlur = 6;
      this.ctx.shadowColor = conn.color;

      this.ctx.beginPath();
      this.ctx.moveTo(x1, y1);
      
      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2 + 18; // slight sag
      this.ctx.quadraticCurveTo(midX, midY, x2, y2);
      this.ctx.stroke();

      this.ctx.restore();
    });
  }

  openInspectionModal(evidenceId) {
    const data = this.getEvidenceDetails(evidenceId);
    if (!data) return;

    const modalTitle = document.getElementById('evidence-modal-title');
    const modalBadge = document.getElementById('evidence-modal-badge');
    const modalCategory = document.getElementById('evidence-modal-category');
    const modalDetails = document.getElementById('evidence-modal-desc');
    const modalAnalysis = document.getElementById('evidence-modal-analysis');

    if (modalTitle) modalTitle.textContent = data.title;
    if (modalBadge) modalBadge.textContent = data.code;
    if (modalCategory) modalCategory.textContent = data.category.toUpperCase();
    if (modalDetails) modalDetails.innerHTML = data.description;
    if (modalAnalysis) modalAnalysis.innerHTML = data.forensicNotes;

    const modalEl = document.getElementById('evidenceDetailModal');
    if (modalEl && window.bootstrap) {
      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
      if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
    }
  }

  getEvidenceDetails(id) {
    const evidenceDb = {
      'ev-1': {
        title: 'Torn Laboratory Journal (Dr. Vance)',
        code: 'EV-01 // BIO-LOG',
        category: 'Forensic',
        description: 'Page torn from the daily journal of Chief Geneticist Dr. Aris Vance. Marked with hasty handwritten formulas and chemical stains.<br><br><em>"The cellular regeneration rate in Specimen Zero has exceeded human limits by 400%. The host organism is showing signs of neural divergence. We must not initiate Phase 3..."</em>',
        forensicNotes: 'Forensic Spectrometry indicates high concentrations of synthetic amino-acid compound VX-99. Matches bio-residue found in Sub-level Cryo Lab.'
      },
      'ev-2': {
        title: 'Encrypted Quantum Flash Drive',
        code: 'EV-02 // HARDWARE',
        category: 'Digital',
        description: 'Military-grade hardware encrypted flash drive found hidden in the air ventilation duct near Sector C Command Room.<br><br>Contains classified project manifest files labeled <span class="text-info font-mono">PROJECT_AEGIS_V2.BIN</span>.',
        forensicNotes: 'Requires Decryption Key via the Central Terminal. Use command <code>decrypt key_alpha</code> in the terminal console to parse contents.'
      },
      'ev-3': {
        title: 'Blackbox Flight/Facility Audio Tape',
        code: 'EV-03 // AUDIO RECORD',
        category: 'Audio',
        description: 'Magnetic tape extracted from the facility primary blackbox flight recorder recovered 20 minutes post-outbreak.<br><br>Contains distorted audio chatter between security team Alpha and Dr. Vance.',
        forensicNotes: 'Spectral audio analysis reveals background alarm frequency matching Sector A Cryo breach at exactly 02:41:09 UTC.'
      },
      'ev-4': {
        title: 'Compromised Blood Vial (Sample-0)',
        code: 'EV-04 // BIOLOGICAL',
        category: 'Forensic',
        description: 'Shattered reinforced glass ampoule containing trace residues of luminescent green coagulant.<br><br>Label reads: <strong>MUTAGEN-X // STRAIN ZERO // DO NOT ADMINISTER</strong>.',
        forensicNotes: 'DNA sequencing reveals non-human telomere splicing. Synthesized using engineered extremophile enzymes.'
      },
      'ev-5': {
        title: 'Security Override Keycard (Level 5)',
        code: 'EV-05 // CREDENTIAL',
        category: 'Digital',
        description: 'High-clearance electronic keycard registered to Security Chief Marcus Reyes. Microchip has physical burn marks on the contact pads.',
        forensicNotes: 'Access logs show this keycard was used to override the emergency quarantine lockdown doors from the inside.'
      },
      'ev-6': {
        title: 'Redacted Whistleblower Memo',
        code: 'EV-06 // MEMO',
        category: 'Memo',
        description: 'Internal printed communication dated 3 days prior to the incident.<br><br>Subject: <span class="redacted" onclick="this.classList.toggle(\'revealed\')">IMMINENT DISASTER IN SECTOR A</span>.<br>Sender: <em>ANONYMOUS</em>. Addressed to Global Health Oversight Council.',
        forensicNotes: 'Watermark analysis points to an internal terminal located in Sector B Engineering.'
      },
      'ev-7': {
        title: 'Surveillance Snapshot (02:44 AM)',
        code: 'EV-07 // PHOTO EVIDENCE',
        category: 'Photo',
        description: 'Thermal imaging frame captured by Perimeter Cam 03 moments after the breach. Shows a masked figure carrying a pressurized transport cooler.',
        forensicNotes: 'Height estimate: 182 cm. Uniform patch matches Private Security Division insignia.'
      }
    };

    return evidenceDb[id] || null;
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.evidenceBoard = new EvidenceBoardEngine('evidence-board', 'evidence-canvas');
});
