/* Koi Oracle: the moving pictures behind the meditations. Every meditation has its own painted scene, filmed ahead of time,
   so any phone plays it smoothly. KoiScene.start(canvas, theme, id), KoiScene.stop(). */
(function () {
  const ALL = ['sleep', 'anxiety', 'abundance', 'love', 'energy', 'relax', 'roots', 'mantra', 'gratitude', 'emotions', 'sound', 'inner', 'decision', 'women'];
  /* the two bedtime stories have their own places: the koi at the waterfall and the tea house in the rain */
  const OWN = { old6: 'falls', old7: 'tea', long_sea: 'relax' };
  const name = (theme, id) => OWN[id] || (ALL.includes(theme) ? theme : 'sleep');
  const still = matchMedia('(prefers-reduced-motion: reduce)'), saver = () => navigator.connection && navigator.connection.saveData;
  let box = null, film = null;
  const play = () => { if (film && !document.hidden) { const p = film.play(); if (p) p.catch(() => { }); } };
  function start(canvas, theme, id) {
    stop(); const n = name(theme, id);
    box = document.createElement('div'); box.className = 'mfilm'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<img class="mb" src="img/m/${n}.jpg" alt=""><div class="mf"><img src="img/m/${n}.jpg" alt=""></div>`;
    canvas.replaceWith(box); document.body.classList.add('medfull');
    if (still.matches || saver()) return;
    film = document.createElement('video'); film.muted = film.defaultMuted = film.loop = film.playsInline = film.autoplay = true;
    ['muted', 'playsinline', 'webkit-playsinline', 'disablepictureinpicture', 'disableremoteplayback'].forEach(a => film.setAttribute(a, '')); film.preload = 'auto'; film.src = `img/m/${n}.mp4`;
    const f = film; f.addEventListener('playing', () => f.classList.add('on'), { once: true });
    box.querySelector('.mf').appendChild(film); play();
  }
  function stop() {
    if (film) { film.pause(); film.removeAttribute('src'); film.load(); film = null; }
    if (box) { box.remove(); box = null; } document.body.classList.remove('medfull');
  }
  /* some phones start a film only after a touch (battery saver): the first touch starts it */
  document.addEventListener('visibilitychange', play); document.addEventListener('pointerup', () => { if (film && film.paused) play(); });
  /* the short film on top of the section */
  const top = () => `<img src="img/m/top.jpg" alt="">${still.matches || saver() ? '' : '<video class="on" src="img/m/top.mp4" muted loop autoplay playsinline webkit-playsinline disablepictureinpicture preload="auto"></video>'}`;
  new MutationObserver(() => { const v = document.querySelector('.xart.med video'); if (v && !v.__k) { v.__k = 1; v.muted = true; const p = v.play(); if (p) p.catch(() => { }); } }).observe(document.documentElement, { childList: true, subtree: true });
  window.KoiScene = { start, stop, top, wide: (theme, id) => `img/m/${name(theme, id)}_w.jpg`, thumb: (theme, id) => `img/m/${name(theme, id)}_s.jpg` };
})();
