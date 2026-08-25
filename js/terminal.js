/**
 * CASE ZERO — Tactical Terminal & Decryption Shell Engine
 * Full interactive terminal emulator with realistic commands, hacking puzzle, and filesystem.
 */

class TacticalTerminal {
  constructor(inputSelector, bodySelector) {
    this.input = document.querySelector(inputSelector);
    this.body = document.querySelector(bodySelector);
    if (!this.input || !this.body) return;

    this.history = [];
    this.historyIndex = -1;
    this.isDecrypted = false;

    this.bindEvents();
    this.printWelcome();
  }

  bindEvents() {
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = this.input.value.trim();
        if (cmd) {
          this.history.push(cmd);
          this.historyIndex = this.history.length;
          this.executeCommand(cmd);
        }
        this.input.value = '';
      } else if (e.key === 'ArrowUp') {
        if (this.history.length > 0 && this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      } else {
        if (window.tacticalAudio) window.tacticalAudio.playClick();
      }
    });

    // Clicking anywhere in the terminal body focuses input
    this.body.parentElement.addEventListener('click', () => {
      this.input.focus();
    });
  }

  printWelcome() {
    this.println('====================================================', 'text-secondary');
    this.println('CASE ZERO // TACTICAL SECURE SHELL v4.8.2-SEC', 'text-info fw-bold');
    this.println('CONNECTED TO: ARCHIVE MAINFRAME // SECTOR C', 'text-success');
    this.println('AUTHENTICATION: ANONYMOUS OPERATIVE CLEARANCE', 'text-warning');
    this.println('Type <span class="text-info fw-bold">help</span> to display available tactical commands.', 'text-light');
    this.println('====================================================', 'text-secondary');
  }

  println(html, cssClass = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${cssClass}`;
    line.innerHTML = html;
    this.body.appendChild(line);
    this.scrollToBottom();
  }

  scrollToBottom() {
    this.body.scrollTop = this.body.scrollHeight;
  }

  executeCommand(rawCmd) {
    // Print user's command line
    this.println(`<span class="terminal-prompt-prefix">OPERATIVE@CASE-ZERO:~$</span> ${this.escapeHtml(rawCmd)}`);

    const parts = rawCmd.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
      case 'help':
      case '?':
        this.cmdHelp();
        break;

      case 'clear':
      case 'cls':
        this.body.innerHTML = '';
        break;

      case 'status':
        this.cmdStatus();
        break;

      case 'ls':
      case 'dir':
        this.cmdLs();
        break;

      case 'cat':
      case 'view':
      case 'read':
        this.cmdCat(args[0]);
        break;

      case 'decrypt':
      case 'crack':
        this.cmdDecrypt(args[0]);
        break;

      case 'cctv':
      case 'cam':
        this.cmdCctv(args[0]);
        break;

      case 'scan':
        this.cmdScan(args[0]);
        break;

      case 'audio':
      case 'play':
        this.cmdAudio(args[0]);
        break;

      case 'override':
        this.cmdOverride(args[0]);
        break;

      case 'triage':
        this.cmdTriage();
        break;

      case 'hint':
        this.cmdHint();
        break;

      case 'about':
        this.println('CASE ZERO is an interactive investigative terminal and classified incident simulator created with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.', 'text-info');
        break;

      default:
        this.println(`Command not recognized: '<span class="text-danger">${this.escapeHtml(cmd)}</span>'. Type <span class="text-info">help</span> for command directory.`, 'text-danger');
        if (window.tacticalAudio) window.tacticalAudio.playError();
        break;
    }
  }

  cmdHelp() {
    this.println('<span class="text-info fw-bold">AVAILABLE TACTICAL PROTOCOLS:</span>');
    this.println('  <span class="text-success font-mono">status</span>             - Display facility DEFCON status & containment vitals');
    this.println('  <span class="text-success font-mono">ls</span>                 - List directory contents in secure archive');
    this.println('  <span class="text-success font-mono">cat &lt;file&gt;</span>         - Read raw file contents (e.g., cat incident_00.log)');
    this.println('  <span class="text-success font-mono">decrypt &lt;key&gt;</span>      - Execute decryption algorithm on encrypted files');
    this.println('  <span class="text-success font-mono">cctv &lt;1-4&gt;</span>         - Switch active surveillance camera channel');
    this.println('  <span class="text-success font-mono">scan &lt;sector&gt;</span>      - Run biometric / radiation sweep on sector (a/b/c/d)');
    this.println('  <span class="text-success font-mono">audio &lt;1-3&gt;</span>        - Stream and decode intercepted audio log');
    this.println('  <span class="text-success font-mono">override &lt;code&gt;</span>    - Submit master containment override code');
    this.println('  <span class="text-success font-mono">triage</span>             - Run medical automated casualty triage analysis');
    this.println('  <span class="text-success font-mono">hint</span>               - Request investigative clue guidance');
    this.println('  <span class="text-success font-mono">clear</span>              - Purge terminal buffer');
  }

  cmdStatus() {
    this.println('====================================================', 'text-secondary');
    this.println('FACILITY VITALS // FACILITY BLACKOUT - DAY 42', 'text-warning fw-bold');
    this.println('  THREAT LEVEL:      <span class="text-danger fw-bold">DEFCON 1 (CRITICAL)</span>');
    this.println('  CONTAINMENT RATIO: <span class="text-danger">14.2% (FAILING)</span>');
    this.println('  ACTIVE OPERATIVES: <span class="text-info">7 / 24 IN FIELD</span>');
    this.println('  MAINFRAME LATENCY: <span class="text-success">12ms (ONLINE)</span>');
    this.println('  RADIATION SECTOR A:<span class="text-danger"> 420 mSv/h (LETHAL)</span>');
    this.println('  PATIENT ZERO LOC:  <span class="text-warning">UNKNOWN // ANOMALOUS BIOMASS</span>');
    this.println('====================================================', 'text-secondary');
    if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
  }

  cmdLs() {
    this.println('Permissions  Owner    Size   Filename', 'text-secondary');
    this.println('-rw-r--r--   SYSTEM   4.2KB  <span class="text-info">incident_00.log</span>');
    this.println('-r--------   SEC-LV5  128KB  <span class="text-danger">project_aegis.enc</span>');
    this.println('-rw-r--r--   VANCE    1.8KB  <span class="text-success">patient_zero_dna.seq</span>');
    this.println('-rw-rw----   REYES    8.4KB  <span class="text-warning">personnel_manifest.csv</span>');
    this.println('-rwxr-xr-x   ROOT     512B   <span class="text-info">security_override.sh</span>');
  }

  cmdCat(fileName) {
    if (!fileName) {
      this.println('Usage: cat &lt;filename&gt; (e.g. cat incident_00.log)', 'text-warning');
      return;
    }

    const fn = fileName.toLowerCase();
    if (fn === 'incident_00.log') {
      this.println('[02:30:14 UTC] Routine cryo temperature fluctuation logged in Pod 0.', 'text-secondary');
      this.println('[02:40:02 UTC] <span class="text-danger">ALERT:</span> Manual door release triggered from Sector C console.', 'text-danger');
      this.println('[02:41:09 UTC] Specimen Zero biomass expanded past primary containment seals.', 'text-warning');
      this.println('[02:44:22 UTC] Dr. Vance seen escaping via emergency ventilation chute with test vials.', 'text-info');
      this.println('[02:50:00 UTC] Automated facility purge protocol overridden by Keycard-5.', 'text-danger');
      if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
    } else if (fn === 'project_aegis.enc') {
      if (this.isDecrypted) {
        this.println('<span class="text-success fw-bold">PROJECT AEGIS: DECLASSIFIED MEMORANDUM</span>');
        this.println('Objective: Synthetic viral weaponization with rapid neural integration.', 'text-light');
        this.println('Primary Vector: Airborne aerosolization via HVAC ventilation shafts.', 'text-light');
        this.println('Prime Suspect: Security Chief Marcus Reyes accepted 5M crypto bounty to orchestrate release.', 'text-warning');
        this.println('Master Override Authorization Key: <span class="text-info fw-bold">ZERO-99</span>', 'text-info');
      } else {
        this.println('01010000 01010010 01001111 01001010 01000101 01000011 01010100 00100000 01000001 01000101 01000111 01001001 01010011 [ENCRYPTED_BLOB_AES_256]', 'text-danger');
        this.println('FILE IS ENCRYPTED. Execute command: <span class="text-info fw-bold">decrypt key_alpha</span> or discover the cipher key in the Evidence Board.', 'text-warning');
        if (window.tacticalAudio) window.tacticalAudio.playError();
      }
    } else if (fn === 'patient_zero_dna.seq') {
      this.println('GENETIC ANALYSIS // SPECIMEN ZERO // TELOMERE ARRAY:', 'text-success');
      this.println('ATG-CGT-TAA-GCC-GCT-AAT-CGG-TAG-CCG-TTA-GGC-TAA-CGA-TGC', 'text-info font-mono');
      this.println('Mutation Index: 98.4% non-terrestrial synthetic genome.', 'text-light');
      this.println('Weakness: Extreme susceptibility to Cryogenic sub-zero flash freezing.', 'text-warning');
    } else if (fn === 'personnel_manifest.csv') {
      this.println('ID      | NAME                | ROLE                  | CLEARANCE | STATUS', 'text-secondary');
      this.println('CZ-101  | Dr. Aris Vance      | Chief Geneticist      | Level 4   | <span class="text-danger">MIA</span>');
      this.println('CZ-102  | Marcus Reyes        | Head of Security      | Level 5   | <span class="text-warning">SUSPECT</span>');
      this.println('CZ-103  | Dr. Elena Rostova   | Bio-Containment Lead  | Level 4   | <span class="text-success">SURVIVED</span>');
      this.println('CZ-104  | Kaelen Voss         | Systems Engineer      | Level 3   | <span class="text-info">ACTIVE</span>');
    } else if (fn === 'security_override.sh') {
      this.println('#!/bin/bash\n# EMERGENCY LOCKDOWN OVERRIDE SCRIPT\n# USAGE: override <AUTHORIZATION_CODE>\n# VALID CODES STORED IN PROJECT_AEGIS ARCHIVE', 'text-secondary');
    } else {
      this.println(`File not found: '${this.escapeHtml(fileName)}'. Use <span class="text-info">ls</span> to list files.`, 'text-danger');
      if (window.tacticalAudio) window.tacticalAudio.playError();
    }
  }

  cmdDecrypt(key) {
    if (!key) {
      this.println('Usage: decrypt &lt;key&gt; (e.g. decrypt key_alpha)', 'text-warning');
      return;
    }

    if (key.toLowerCase() === 'key_alpha' || key.toLowerCase() === 'aegis' || key.toLowerCase() === 'zero') {
      this.println('INITIALIZING QUANTUM DECRYPTION MATRIX...', 'text-warning');
      let steps = 0;
      const interval = setInterval(() => {
        steps++;
        const hashes = ['#$@!9814', '0xFA39BC', 'CYBER_HASH_44', 'KEY_FOUND: 0x99'];
        this.println(`[SCANNING BLOCK ${steps * 25}%] Scrambling: ${hashes[steps - 1]}...`, 'text-secondary');
        if (window.tacticalAudio) window.tacticalAudio.playClick();

        if (steps >= 4) {
          clearInterval(interval);
          this.isDecrypted = true;
          this.println('<span class="text-success fw-bold">✔ DECRYPTION COMPLETE! PROJECT_AEGIS.ENC UNLOCKED.</span>');
          this.println('Type <span class="text-info fw-bold">cat project_aegis.enc</span> to read unredacted briefing.', 'text-light');
          if (window.tacticalAudio) window.tacticalAudio.playSuccess();
        }
      }, 350);
    } else {
      this.println(`DECRYPTION FAILED: Invalid decryption key '${this.escapeHtml(key)}'. Check Evidence Board EV-02 for hints.`, 'text-danger');
      if (window.tacticalAudio) window.tacticalAudio.playError();
    }
  }

  cmdCctv(camId) {
    const id = parseInt(camId, 10);
    if (id >= 1 && id <= 4 && window.tacticalCCTV) {
      window.tacticalCCTV.switchCamera(id);
      const camBtns = document.querySelectorAll('.cctv-btn-channel');
      camBtns.forEach(b => {
        if (parseInt(b.dataset.cam, 10) === id) b.classList.add('active');
        else b.classList.remove('active');
      });
      this.println(`Surveillance feed switched to Camera 0${id}.`, 'text-success');
      if (window.tacticalAudio) window.tacticalAudio.playRadioStatic(0.2);
    } else {
      this.println('Usage: cctv &lt;1|2|3|4&gt;', 'text-warning');
    }
  }

  cmdScan(sector) {
    if (!sector) {
      this.println('Usage: scan &lt;sector-a|sector-b|sector-c|sector-d&gt;', 'text-warning');
      return;
    }
    const sec = sector.toLowerCase();
    this.println(`SCANNING ${sec.toUpperCase()} SENSOR ARRAYS...`, 'text-info');
    setTimeout(() => {
      if (sec.includes('a')) {
        this.println('[SECTOR A] Biological spore saturation: 94.2% // CRITICAL BREACH', 'text-danger');
      } else if (sec.includes('b')) {
        this.println('[SECTOR B] Generator 02 thermal radiation at 82% // STABLE', 'text-warning');
      } else if (sec.includes('c')) {
        this.println('[SECTOR C] Mainframe secure // Firewall intact', 'text-success');
      } else {
        this.println('[SECTOR D] Perimeter blast doors sealed // Sentry turrets live', 'text-info');
      }
      if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
    }, 600);
  }

  cmdAudio(audioId) {
    this.println(`STREAMING INTERCEPTED AUDIO FEED #${audioId || 1}...`, 'text-warning');
    if (window.tacticalAudio) {
      window.tacticalAudio.playSimulatedAudioLog(audioId, () => {
        this.println('[AUDIO STREAM CONCLUDED] Recording stored in Evidence Tape Archive.', 'text-success');
      });
    }
  }

  cmdOverride(code) {
    if (!code) {
      this.println('Usage: override &lt;AUTHORIZATION_CODE&gt; (e.g. override ZERO-99)', 'text-warning');
      return;
    }

    if (code.toUpperCase() === 'ZERO-99') {
      this.println('<span class="text-success fw-bold">★★ AUTHORIZATION GRANTED: LEVEL 5 CLEARANCE OVERRIDE ★★</span>');
      this.println('All sector blast doors unlocked. Facility quarantine containment re-initialized.', 'text-light');
      this.println('INVESTIGATION PROGRESS: 100%. Proceed to CASE VERDICT section to claim Clearance Certificate.', 'text-info');
      if (window.tacticalAudio) window.tacticalAudio.playSuccess();
      
      // Update badge in UI if present
      const clearanceBadge = document.getElementById('user-clearance-level');
      if (clearanceBadge) clearanceBadge.textContent = 'CLEARANCE: LEVEL 5 (MASTER)';
    } else {
      this.println(`ACCESS DENIED: Authorization code '${this.escapeHtml(code)}' is invalid. Decrypt project_aegis.enc for the key.`, 'text-danger');
      if (window.tacticalAudio) window.tacticalAudio.playError();
    }
  }

  cmdTriage() {
    this.println('================ CASUALTY TRIAGE REPORT ================', 'text-secondary');
    this.println('Total Personnel: 48', 'text-light');
    this.println('Confirmed Casualties: 31', 'text-danger');
    this.println('Infected Quarantine: 10', 'text-warning');
    this.println('Survivors / Operatives: 7', 'text-success');
    this.println('Primary Cause of Death: Acute neuro-toxic cellular lysis.', 'text-secondary');
    this.println('========================================================', 'text-secondary');
    if (window.tacticalAudio) window.tacticalAudio.playRadarBlip();
  }

  cmdHint() {
    this.println('<span class="text-warning fw-bold">INVESTIGATIVE HINTS:</span>');
    this.println('1. Check the Evidence Board and drag items to inspect relationships.');
    this.println('2. In terminal, type <span class="text-info">cat incident_00.log</span> then <span class="text-info">decrypt key_alpha</span>.');
    this.println('3. Read <span class="text-info">cat project_aegis.enc</span> to find the master override code.');
    this.println('4. Head to the Case Verdict section and connect the Culprit, Vector, and Patient Zero!');
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.tacticalTerminal = new TacticalTerminal('#terminal-input', '#terminal-body');
});
