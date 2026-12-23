/* The red sun under the active tab glides from character to character. */
(function () {
  const nav = document.querySelector('nav.tabs .wrap'); if (!nav) return;
  const ind = document.createElement('i'); ind.className = 'ind'; ind.setAttribute('aria-hidden', 'true');
  let raf = 0;
  function place() {
    raf = 0;
    if (ind.parentNode !== nav) nav.prepend(ind);
    const b = nav.querySelector('button.on'), ch = b && b.querySelector('.ch');
    if (!ch) { ind.style.opacity = 0; return; }
    const x = b.offsetLeft + ch.offsetLeft + ch.offsetWidth / 2 - 23, y = b.offsetTop + ch.offsetTop + ch.offsetHeight / 2 - 23;
    ind.style.opacity = 1; ind.style.transform = `translate(${x}px,${y}px)`;
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(place); };
  new MutationObserver(ask).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', ask);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ask);
  ask();
})();
