(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  // Reading progress indicator.
  const progress = $('[data-reading-progress]');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Mobile navigation.
  const menuButton = $('.menu-toggle');
  const nav = $('#primary-nav');
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  $$('#primary-nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  // Interest selector: descriptive copy stays deliberately framed as curiosity.
  const interestCopy = {
    'Programming': 'Learning how code turns ideas into tools, systems, and experiences.',
    'Artificial intelligence': 'Exploring how intelligent systems are built and how they may shape the future.',
    'Cybersecurity': 'Interested in how digital systems work, where they become vulnerable, and how they can be protected.',
    'Web development': 'Exploring how design, code, and interaction come together in the browser.',
    'Design': 'Experimenting with visual communication, interfaces, and creative problem-solving.',
    'Video editing': 'Exploring how timing, visuals, and sound can shape a story.',
    'Hardware & networking': 'Curious about the physical components and connections behind computing systems.',
    'Science, business & creative media': 'Following ideas across disciplines to understand how technology connects with the wider world.'
  };
  const interestOutput = $('[data-interest-output]');
  const interestDescription = $('[data-interest-description]');
  $$('.interest-item').forEach(button => button.addEventListener('click', () => {
    $$('.interest-item').forEach(item => item.classList.toggle('active', item === button));
    const name = button.dataset.interest;
    interestOutput.textContent = name;
    interestDescription.textContent = interestCopy[name] || 'An area of curiosity and ongoing exploration.';
  }));

  // Small, local portfolio terminal. No commands execute on the system.
  const panel = $('#terminal-panel');
  const backdrop = $('.terminal-backdrop');
  const trigger = $('.terminal-trigger');
  const closeButton = $('.terminal-close');
  const form = $('.terminal-form');
  const input = $('#terminal-input');
  const output = $('.terminal-output');
  const openTerminal = () => {
    panel.classList.add('open'); backdrop.classList.add('open');
    panel.setAttribute('aria-hidden', 'false'); trigger?.setAttribute('aria-expanded', 'true');
    window.setTimeout(() => input.focus(), 80);
  };
  const closeTerminal = () => {
    panel.classList.remove('open'); backdrop.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true'); trigger?.setAttribute('aria-expanded', 'false');
  };
  trigger.addEventListener('click', openTerminal);
  closeButton.addEventListener('click', closeTerminal);
  backdrop.addEventListener('click', closeTerminal);
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); panel.classList.contains('open') ? closeTerminal() : openTerminal(); }
    if (event.key === 'Escape') closeTerminal();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const command = input.value.trim().toLowerCase();
    if (!command) return;
    const responses = {
      help: 'AVAILABLE COMMANDS\nhelp     — show this list\nabout    — read the operator dossier\ninterests — jump to areas of exploration\narchive  — view project placeholders\ncontact  — jump to contact',
      about: 'OPERATOR: TAWHID KHAN\nCODENAME: PHANTOM\nSTATUS: STUDENT / LEARNING\nFIELD: COMPUTER SCIENCE / IT\nOBJECTIVE: CYBERSECURITY PROFESSIONAL',
      interests: 'ROUTING TO: AREAS OF EXPLORATION',
      archive: 'ARCHIVE STATUS: OPEN\nREAL PROJECTS: AWAITING ENTRIES\nNO CONCEPT IS PRESENTED AS DEPLOYED WORK.',
      contact: 'CONTACT DETAILS HAVE NOT BEEN ADDED YET. Replace the email placeholder in index.html when ready.'
    };
    output.textContent = `> ${command}\n${responses[command] || 'Command not found. Type help to see available commands.'}`;
    input.value = '';
    if (command === 'interests' || command === 'archive' || command === 'contact') {
      closeTerminal(); document.querySelector(`#${command === 'interests' ? 'interests' : command === 'archive' ? 'lab' : 'contact'}`).scrollIntoView({ behavior: 'smooth' });
    }
  });
})();
