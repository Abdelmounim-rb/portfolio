(() => {
  const select = selector => document.querySelector(selector);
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