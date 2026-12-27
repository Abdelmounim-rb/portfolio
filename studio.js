(() => {
  const select = selector => document.querySelector(selector);
  const slider = select('#compare-range');
  function split() {
    const value = Number(slider.value);
    const frame = slider.parentElement;
    frame.style.setProperty('--split', value + '%');
    frame.querySelector('.before-tag').hidden = value < 21;
    frame.querySelector('.after-tag').hidden = value > 79;
    slider.setAttribute('aria-valuetext', value + '% portrait, ' + (100 - value) + '% thumbnail');
  }
  slider.addEventListener('input', split);
  split();

  const dialog = select('#reel-player');
  const video = dialog.querySelector('video');
  const error = dialog.querySelector('p');
  const open = select('#start-reel');
  open.addEventListener('click', () => {
    if (!dialog.showModal) { location.href = '/rb1-reel.mp4'; return; }
    dialog.showModal();
    error.hidden = true;
    if (!video.hasAttribute('src')) video.src = !video.canPlayType('video/mp4; codecs="avc1.64001F"') && video.canPlayType('video/webm; codecs="vp9"') ? '/rb1-reel.webm' : '/rb1-reel.mp4';
    video.play().catch(() => { if (dialog.open && video.error) error.hidden = false; });
  });
  video.addEventListener('error', () => { error.hidden = false; });
  select('#stop-reel').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    if (open.offsetWidth) open.focus({preventScroll:true});
  });
  addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });

  const hero = select('.studio .w');
  const motion = matchMedia('(hover:hover) and (pointer:fine) and (min-width:761px) and (prefers-reduced-motion:no-preference)');
  let frame = 0, x, y;
  function move(event) {
    if (event.pointerType === 'touch') return;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = x - rect.left, dy = y - rect.top;
      hero.style.setProperty('--shift-x', (dx/rect.width - .5)*16 + 'px');
      hero.style.setProperty('--shift-y', (dy/rect.height - .5)*12 + 'px');
      hero.style.setProperty('--light-x', dx - 160 + 'px');
      hero.style.setProperty('--light-y', dy - 160 + 'px');
      hero.style.setProperty('--glow','1');
    });
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    ['--shift-x','--shift-y','--glow'].forEach(name => hero.style.removeProperty(name));
  }
  function bind() {
    reset();
    hero.removeEventListener('pointermove',move);
    if (motion.matches) hero.addEventListener('pointermove',move,{passive:true});
  }
  hero.addEventListener('pointerleave',reset);
  if (motion.addEventListener) motion.addEventListener('change',bind);
  bind();
})();