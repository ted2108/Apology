(() => {
  const ambient = document.getElementById('ambient');
  const screenOne = document.getElementById('screenOne');
  const screenTwo = document.getElementById('screenTwo');
  const noButton = document.getElementById('noButton');
  const yesButton = document.getElementById('yesButton');
  const teaser = document.getElementById('teaser');
  const messages = ['Hehe, not so fast! 🥺','Are you sure, princess? 🐼','My panda heart is breaking! 💔','Okay okay, I know I messed up 😭','Please? Just one little YES? 🥹'];
  let attempts = 0;
  let noIsPositioned = false;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Light ambient hearts and sparkles keep the scene alive without heavy animation work.
  const symbols = ['♡','✦','♥','✧'];
  for (let i=0; i<17; i++) {
    const item = document.createElement('span');
    item.className = 'floaty';
    item.textContent = symbols[i % symbols.length];
    item.style.left = `${Math.random()*100}%`;
    item.style.fontSize = `${11+Math.random()*16}px`;
    item.style.setProperty('--sway', `${Math.round((Math.random()-.5)*150)}px`);
    item.style.animationDuration = `${12+Math.random()*16}s`;
    item.style.animationDelay = `${-Math.random()*25}s`;
    ambient.appendChild(item);
  }

  function moveNoButton() {
    attempts++;
    teaser.textContent = messages[(attempts-1) % messages.length];
    if (!noIsPositioned) {
      const rect = noButton.getBoundingClientRect();
      noButton.style.position = 'fixed';
      noButton.style.left = `${rect.left}px`;
      noButton.style.top = `${rect.top}px`;
      noButton.style.margin = '0';
      noIsPositioned = true;
    }
    const rect = noButton.getBoundingClientRect();
    const pad = 12;
    const maxLeft = Math.max(pad, innerWidth - rect.width - pad);
    const maxTop = Math.max(pad, innerHeight - rect.height - pad);
    let left, top;
    // Keep it away from YES and the question where the screen is wide enough.
    const yes = yesButton.getBoundingClientRect();
    for (let i=0; i<10; i++) {
      left = pad + Math.random() * (maxLeft-pad);
      top = pad + Math.random() * (maxTop-pad);
      const overlapsYes = left < yes.right+20 && left+rect.width > yes.left-20 && top < yes.bottom+20 && top+rect.height > yes.top-20;
      if (!overlapsYes) break;
    }
    noButton.style.left = `${Math.min(maxLeft,left)}px`;
    noButton.style.top = `${Math.min(maxTop,top)}px`;
    noButton.style.transform = `rotate(${Math.random()*12-6}deg)`;
  }
  noButton.addEventListener('pointerenter', moveNoButton);
  noButton.addEventListener('pointerdown', event => { event.preventDefault(); moveNoButton(); });
  noButton.addEventListener('focus', moveNoButton);
  window.addEventListener('resize', () => { if (noIsPositioned) moveNoButton(); });

  function heartExplosion() {
    const burst = document.getElementById('heartBurst');
    const rect = yesButton.getBoundingClientRect();
    const x = rect.left + rect.width/2;
    const y = rect.top + rect.height/2;
    for (let i=0; i<34; i++) {
      const heart = document.createElement('span');
      heart.className = 'burst-heart';
      heart.textContent = ['💗','💕','♡','💖'][i%4];
      const angle = Math.PI*2*i/34;
      const distance = 90 + Math.random()*180;
      heart.style.setProperty('--x', `${x}px`);
      heart.style.setProperty('--y', `${y}px`);
      heart.style.setProperty('--dx', `${Math.cos(angle)*distance}px`);
      heart.style.setProperty('--dy', `${Math.sin(angle)*distance}px`);
      heart.style.setProperty('--size', `${16+Math.random()*16}px`);
      heart.style.setProperty('--rot', `${Math.random()*70-35}deg`);
      burst.appendChild(heart);
      setTimeout(() => heart.remove(), 1400);
    }
  }
  yesButton.addEventListener('click', () => {
    yesButton.disabled = true;
    noButton.hidden = true;
    heartExplosion();
    document.body.classList.add('transitioning');
    window.setTimeout(() => {
      screenOne.classList.remove('active');
      screenOne.setAttribute('inert','');
      screenTwo.classList.add('active');
      screenTwo.removeAttribute('inert');
      window.scrollTo({top:0,behavior:reduceMotion?'instant':'smooth'});
    }, reduceMotion ? 30 : 650);
  });

  // A missing jpg intentionally reveals its styled placeholder. Replace with your own images.
  document.querySelectorAll('.photo-frame img').forEach(img => {
    img.addEventListener('load', () => img.classList.add('loaded'));
    img.addEventListener('error', () => img.classList.remove('loaded'));
  });
})();

