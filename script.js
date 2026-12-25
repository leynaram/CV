/* ═══════════════════════════════════════════════
   LEYNA RAHMOUNI — HACKED PORTFOLIO v2
   Full hack sequence → matrix rain → decrypt → HUD → terminal
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── MATRIX RAIN ─── */
  const canvas = document.getElementById('matrixCanvas');
  const ctx = canvas.getContext('2d');
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF{}[]<>/\\|';
  let columns, drops;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const size = 14;
    columns = Math.floor(canvas.width / size);
    drops = Array.from({ length: columns }, () => Math.random() * -50);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(10,10,15,0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff88';
    ctx.font = '14px monospace';
    for (let i = 0; i < columns; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 14, drops[i] * 14);
      if (drops[i] * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(drawMatrix);
  }
  drawMatrix();

  /* ─── HACK SEQUENCE ─── */
  const hackSeq = document.getElementById('hackSequence');
  const stageCorrupt = document.getElementById('stage-corrupt');
  const stageTerminal = document.getElementById('stage-terminal');
  const stageGranted = document.getElementById('stage-granted');
  const corruptGrid = document.getElementById('corruptGrid');
  const hackTermOutput = document.getElementById('hackTermOutput');
  const grantedFill = document.getElementById('grantedFill');
  const mainSite = document.getElementById('mainSite');

  // Skip hack for recruiter deep-links or repeat visits
  const skipHack = sessionStorage.getItem('hackDone') || window.location.hash.length > 1;

  if (skipHack) {
    hackSeq.style.display = 'none';
    mainSite.classList.remove('hidden-site');
    initSite();
  } else {
    runHackSequence();
  }

  function runHackSequence() {
    // Stage 1: Corruption — fill screen with random chars
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`0123456789ABCDEFabcdef█▓▒░';
    let corruptText = '';
    for (let i = 0; i < 4000; i++) {
      corruptText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
    }
    corruptGrid.textContent = corruptText;

    // Flicker the corruption
    let flickerCount = 0;
    const flickerInterval = setInterval(() => {
      corruptGrid.style.opacity = Math.random() > 0.5 ? '0.8' : '0.3';
      flickerCount++;
      if (flickerCount > 12) clearInterval(flickerInterval);
    }, 100);

    // Stage 2: Terminal — after 1.5s
    setTimeout(() => {
      stageCorrupt.classList.add('hidden');
      stageTerminal.classList.remove('hidden');
      typeHackCommands();
    }, 1500);
  }

  function typeHackCommands() {
    const lines = [
      { text: '$ nmap -sS -O 192.168.1.42', cls: 'cmd', delay: 400 },
      { text: 'PORT    STATE  SERVICE', cls: '', delay: 200 },
      { text: '22/tcp  open   ssh', cls: 'ok', delay: 100 },
      { text: '443/tcp open   https', cls: 'ok', delay: 100 },
      { text: '8080/tcp open  http-proxy', cls: 'ok', delay: 100 },
      { text: '', cls: '', delay: 300 },
      { text: '$ ssh root@192.168.1.42', cls: 'cmd', delay: 500 },
      { text: 'Trying 192.168.1.42...', cls: 'info', delay: 400 },
      { text: 'Password: ************', cls: 'fail', delay: 300 },
      { text: 'Permission denied. Trying brute-force...', cls: 'fail', delay: 600 },
      { text: '[████████████████████████] 100%', cls: 'ok', delay: 800 },
      { text: 'root@leyna-system:~# ACCESS GRANTED', cls: 'ok', delay: 400 },
      { text: '', cls: '', delay: 200 },
      { text: '$ cat /etc/hostname', cls: 'cmd', delay: 300 },
      { text: 'leyna-portfolio-node', cls: 'ok', delay: 200 },
      { text: '$ ls /home/leyna/', cls: 'cmd', delay: 300 },
      { text: 'profile/  experience/  skills/  projects/  certs/  .ssh/', cls: '', delay: 200 },
      { text: '', cls: '', delay: 200 },
      { text: '$ exfiltrating profile data...', cls: 'info', delay: 500 },
    ];

    let i = 0;
    function nextLine() {
      if (i >= lines.length) {
        // Stage 3: Access Granted
        setTimeout(() => {
          stageTerminal.classList.add('hidden');
          stageGranted.classList.remove('hidden');
          setTimeout(() => { grantedFill.style.width = '100%'; }, 100);
          // Reveal main site
          setTimeout(() => {
            hackSeq.style.opacity = '0';
            hackSeq.style.transition = 'opacity .6s';
            mainSite.classList.remove('hidden-site');
            mainSite.style.opacity = '0';
            mainSite.style.transition = 'opacity .8s';
            setTimeout(() => {
              mainSite.style.opacity = '1';
              hackSeq.style.display = 'none';
              sessionStorage.setItem('hackDone', '1');
              initSite();
            }, 200);
          }, 2200);
        }, 400);
        return;
      }
      const line = lines[i];
      const p = document.createElement('p');
      p.className = line.cls;
      p.textContent = line.text;
      hackTermOutput.appendChild(p);
      hackTermOutput.scrollTop = hackTermOutput.scrollHeight;
      i++;
      setTimeout(nextLine, line.delay);
    }
    nextLine();
  }

  /* ─── INIT MAIN SITE ─── */
  function initSite() {
    initHUD();
    initDecrypt();
    initReveal();
    initFilters();
    initTerminal();
    initRecruiter();
  }

  /* ─── HACKER HUD ─── */
  function initHUD() {
    const hudTime = document.getElementById('hudTime');
    const hudStatus = document.getElementById('hudStatus');
    function updateClock() {
      const now = new Date();
      hudTime.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Update HUD status based on visible section
    const sections = document.querySelectorAll('.section[id]');
    const statusMap = {
      home: 'READING /home/leyna/identity.sys',
      about: 'EXTRACTING profile data...',
      experience: 'PARSING activity logs...',
      skills: 'DECRYPTING capabilities.conf',
      projects: 'BROWSING classified files...',
      education: 'DUMPING credentials...',
      contact: 'CHANNEL OPEN — AWAITING INPUT',
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            hudStatus.textContent = statusMap[e.target.id] || 'BROWSING FILES...';
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((s) => obs.observe(s));
  }

  /* ─── TEXT DECRYPT ANIMATION ─── */
  function initDecrypt() {
    const glyphChars = '!@#$%^&*()_+-=[]{}|;:<>?/~0123456789ABCDEF';
    const decryptEls = document.querySelectorAll('[data-decrypt]');

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.decrypted) {
            entry.target.dataset.decrypted = '1';
            scrambleText(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    decryptEls.forEach((el) => {
      el.dataset.original = el.textContent;
      obs.observe(el);
    });

    function scrambleText(el) {
      const original = el.dataset.original;
      const length = original.length;
      let iteration = 0;
      const maxIterations = length * 2;
      const interval = setInterval(() => {
        el.textContent = original
          .split('')
          .map((char, i) => {
            if (i < iteration / 2) return original[i];
            return glyphChars[Math.floor(Math.random() * glyphChars.length)];
          })
          .join('');
        iteration++;
        if (iteration >= maxIterations) {
          el.textContent = original;
          clearInterval(interval);
        }
      }, 30);
    }
  }

  /* ─── SCROLL REVEAL ─── */
  function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((r) => obs.observe(r));
  }

  /* ─── PROJECT FILTERS ─── */
  function initFilters() {
    const buttons = document.querySelectorAll('.filter[data-filter]');
    const cards = document.querySelectorAll('.case-card[data-category]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        cards.forEach((card) => {
          if (f === 'all' || card.dataset.category.includes(f)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ─── TERMINAL ─── */
  function initTerminal() {
    const panel = document.getElementById('terminalPanel');
    const toggleBtn = document.getElementById('terminalToggle');
    const closeBtn = document.getElementById('terminalClose');
    const form = document.getElementById('terminalForm');
    const input = document.getElementById('terminalInput');
    const output = document.getElementById('terminalOutput');

    if (!panel || !toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      panel.classList.toggle('open');
      panel.setAttribute('aria-hidden', !panel.classList.contains('open'));
      if (panel.classList.contains('open')) input.focus();
    });
    closeBtn.addEventListener('click', () => {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
    });
    panel.addEventListener('click', (e) => {
      if (e.target === panel) {
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden', 'true');
      }
    });

    const commands = {
      help: () =>
        'Available commands: <strong>help</strong> · <strong>whoami</strong> · <strong>skills</strong> · <strong>contact</strong> · <strong>projects</strong> · <strong>nmap</strong> · <strong>exploit</strong> · <strong>hack</strong> · <strong>sudo</strong> · <strong>rm</strong> · <strong>clear</strong>',
      whoami: () => '<strong>Leyna Rahmouni</strong> — Cybersecurity Administrator · SOC · DevSecOps · GRC',
      skills: () =>
        'SOC & SIEM · Forensic · GRC (ISO 27001 / PCI DSS / DORA) · Cloud (AWS / Azure) · Dev (Python / JS / PHP) · AI (LLM / Ollama / Claude)',
      contact: () =>
        'Email: <strong>leyna.rahmouni@outlook.fr</strong><br>LinkedIn: <a href="https://linkedin.com/in/leynarahmouni" target="_blank">linkedin.com/in/leynarahmouni</a>',
      projects: () =>
        '→ <strong>JobPilot</strong> — job search & tracking<br>→ <strong>ARIA</strong> — cybersecurity AI agent<br>→ <strong>Commucard</strong> — digital loyalty SaaS<br>→ <strong>SOC/SIEM</strong> — detection & investigation',
      nmap: () =>
        'Scanning target...<br>PORT    STATE   SERVICE<br>22/tcp  open    ssh<br>443/tcp open    https<br>All <strong>1000</strong> ports scanned. Host is up.',
      exploit: () => '<span class="warn">⚠ Nice try. This system is already compromised... by its owner.</span>',
      hack: () => '<span class="warn">⚠ You are already inside. Type "help" to explore.</span>',
      sudo: () => '<span class="warn">⚠ You already have root access. What more do you want?</span>',
      rm: () => '<span style="color:var(--red)">⛔ Permission denied — nice try though.</span>',
      clear: () => '__CLEAR__',
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const cmd = input.value.trim().toLowerCase();
      input.value = '';
      if (!cmd) return;

      const echo = document.createElement('p');
      echo.innerHTML = `<span style="color:var(--accent)">hacker@leyna:~$</span> ${cmd}`;
      output.appendChild(echo);

      const result = document.createElement('p');
      if (commands[cmd]) {
        const res = commands[cmd]();
        if (res === '__CLEAR__') {
          output.innerHTML =
            '<p>Leyna Security Shell v2.0 — <span class="warn">BREACHED EDITION</span></p><p>Type <strong>help</strong> to list commands.</p>';
          return;
        }
        result.innerHTML = res;
      } else {
        result.innerHTML = `<span style="color:var(--red)">Command not found:</span> ${cmd}. Type <strong>help</strong>.`;
      }
      output.appendChild(result);
      output.scrollTop = output.scrollHeight;
    });
  }

  /* ─── RECRUITER MODE ─── */
  function initRecruiter() {
    const btn = document.getElementById('recruiterMode');
    if (!btn) return;
    btn.addEventListener('click', () => {
      document.body.classList.toggle('recruiter-mode');
      btn.classList.toggle('active');
      btn.textContent = document.body.classList.contains('recruiter-mode')
        ? 'HACKER MODE'
        : 'RECRUITER MODE';
    });
  }
})();
