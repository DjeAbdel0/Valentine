(() => {
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const heartsBg = document.querySelector('.hearts-background');
  const buttonContainer = document.querySelector('.button-container');

  const noTexts = [
    'Wesh ?? 😳',
    'Tabuse 😅',
    'Stp non 🥺',
    'Raté 💨',
    'Nulle 💘',
    'Encore raté 😭',
    'Bon allez... Oui? 😏'
  ];
  let noCount = 0;

  function isSmallScreen() {
    return window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
  }

  function createHeart() {
    if (!heartsBg) return;

    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = Math.random() > 0.5 ? '💕' : '💖';

    const left = Math.random() * 100;
    const size = 16 + Math.random() * 20;
    const duration = 4 + Math.random() * 4;

    heart.style.left = `${left}vw`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.bottom = `-40px`;

    heartsBg.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  function startHearts() {
    // light background hearts
    window.setInterval(createHeart, 450);
  }

  function moveNoButton() {
    if (!noBtn) return;

    const padding = 14;

    // Update label first (width changes affect safe bounds on mobile)
    noBtn.textContent = noTexts[noCount % noTexts.length];
    noCount += 1;

    const rect = noBtn.getBoundingClientRect();

    // Mobile: make it FLY to a random position on the screen.
    // Clamp it so the entire button stays inside the viewport.
    if (isSmallScreen()) {
      const vv = window.visualViewport;
      const viewportWidth = vv?.width ?? window.innerWidth;
      const viewportHeight = vv?.height ?? window.innerHeight;
      const viewportOffsetLeft = vv?.offsetLeft ?? 0;
      const viewportOffsetTop = vv?.offsetTop ?? 0;

      // Reduce range (avoid going near the very bottom where mobile browser UI can cover it)
      const safeLeft = viewportOffsetLeft + padding;
      const safeTop = viewportOffsetTop + padding;
      const safeRight = Math.max(safeLeft, viewportOffsetLeft + viewportWidth - rect.width - padding);
      const safeBottom = Math.max(safeTop, viewportOffsetTop + viewportHeight - rect.height - (padding + 60));

      // Pick a point within a smaller central band for reliability
      const rangeX = Math.max(0, safeRight - safeLeft);
      const rangeY = Math.max(0, safeBottom - safeTop);
      const x = safeLeft + (0.15 + Math.random() * 0.7) * rangeX;
      const y = safeTop + (0.10 + Math.random() * 0.65) * rangeY;

      const rot = (Math.random() * 2 - 1) * 35;
      const tilt = (Math.random() * 2 - 1) * 10;

      noBtn.style.position = 'fixed';
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
      noBtn.style.zIndex = 9999;
      noBtn.style.transition = 'left 160ms ease-out, top 160ms ease-out, transform 200ms ease-out';
      noBtn.style.transform = `translate3d(0, 0, 0) rotate(${rot}deg) scale(0.92) skew(${tilt}deg)`;

      // little "whoosh" settle
      window.setTimeout(() => {
        noBtn.style.transform = `translate3d(0, 0, 0) rotate(${rot}deg) scale(1)`;
      }, 130);
    } else {
      // Desktop: playful escape across the viewport
      // Put the label update back to normal behavior (already done above)
      const maxX = window.innerWidth - rect.width - padding;
      const maxY = window.innerHeight - rect.height - padding;

      const x = Math.max(padding, Math.random() * maxX);
      const y = Math.max(padding, Math.random() * maxY);

      noBtn.style.position = 'fixed';
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
      noBtn.style.zIndex = 9999;
    }

    // make it shrink a bit over time to “encourage” yes
    const scale = Math.max(0.65, 1 - noCount * 0.05);
    if (!isSmallScreen()) {
      noBtn.style.transform = `scale(${scale})`;
    }
  }

  function goThankYou() {
    window.location.href = 'thankyou.html';
  }

  // Events
  if (yesBtn) {
    yesBtn.addEventListener('click', goThankYou);
  }

  if (noBtn) {
    // dodge on hover/touchstart so it works on mobile too
    noBtn.addEventListener('mouseenter', moveNoButton);
    noBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      moveNoButton();
    }, { passive: false });

    // if they actually click it, still be nice: redirect anyway
    noBtn.addEventListener('click', goThankYou);
  }

  // Start ambient animation
  startHearts();
})();
