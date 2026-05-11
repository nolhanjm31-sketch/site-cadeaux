/* ============================================
   main.js — Site romantique pour ma chérie 💕
   ============================================ */

/* ---------- 1. PÉTALES QUI TOMBENT ---------- */
(function createPetals() {
  const container = document.getElementById('petals');
  if (!container) return;

  const SYMBOLS = ['🌸', '🌹', '💕', '❤️', '✨', '🌺', '💗'];
  const COUNT   = 18;

  for (let i = 0; i < COUNT; i++) {
    const petal = document.createElement('span');
    petal.classList.add('petal');
    petal.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    // Position & taille aléatoires
    petal.style.left     = `${Math.random() * 100}vw`;
    petal.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;

    // Durée et délai aléatoires
    const duration = 7 + Math.random() * 10;   // 7s → 17s
    const delay    = Math.random() * 12;        // décalage initial
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay    = `-${delay}s`; // négatif = commence en cours

    container.appendChild(petal);
  }
})();


/* ---------- 2. APPARITION DES CARTES AU SCROLL ---------- */
(function animateGiftCards() {
  const cards = document.querySelectorAll('.gift-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card  = entry.target;
          const delay = parseInt(card.dataset.delay || 0, 10);

          setTimeout(() => {
            card.classList.add('visible');
          }, delay);

          observer.unobserve(card); // se déclenche une seule fois
        }
      });
    },
    { threshold: 0.1 }
  );

  cards.forEach((card) => observer.observe(card));
})();


/* ---------- 3. PETITE SURPRISE AU CLIC SUR UNE CARTE ---------- */
(function cardClickSurprise() {
  const cards = document.querySelectorAll('.gift-card');
  if (!cards.length) return;

  const messages = [
    '💕 Je t\'aime !',
    '🌹 Rien que pour toi…',
    '✨ Tu mérites le meilleur !',
    '💗 Mon cœur est à toi.',
    '🌸 Pour toujours et à jamais.',
    '❤️ Chaque jour avec toi est magique.',
  ];

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const msg = messages[Math.floor(Math.random() * messages.length)];
      showToast(msg);
    });
  });

  function showToast(text) {
    // Supprime un toast existant
    const old = document.getElementById('love-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.id = 'love-toast';
    toast.textContent = text;
    Object.assign(toast.style, {
      position:     'fixed',
      bottom:       '2rem',
      left:         '50%',
      transform:    'translateX(-50%) translateY(20px)',
      background:   'linear-gradient(135deg, #c0616e, #e8a0a8)',
      color:        '#fff',
      padding:      '0.85rem 2rem',
      borderRadius: '50px',
      fontFamily:   "'Quicksand', sans-serif",
      fontSize:     '1rem',
      fontWeight:   '600',
      boxShadow:    '0 10px 30px rgba(192,97,110,0.35)',
      zIndex:       '9999',
      opacity:      '0',
      transition:   'opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1), transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      pointerEvents:'none',
      letterSpacing: '0.02em'
    });

    document.body.appendChild(toast);

    // Entrée
    requestAnimationFrame(() => {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Sortie après 2.5s
    setTimeout(() => {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 350);
    }, 2500);
  }
})();