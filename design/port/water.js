  /* the water lies behind every page; the landscape stands above it on the home page and at the sign-in and drifts away while scrolling */
  const skyEl = $('#sky'), mainEl = $('#main'), regOpen = () => document.body.classList.contains('onb-open');
  const vis = e => e.offsetWidth > 0;
  const skyOn = () => regOpen() || view === 'home';
  const skyShift = () => { const k = innerWidth > 640 ? 0 : innerWidth / 390; return regOpen() ? ($('#reg .rwrap.low') ? 0 : 60 * k) : 60 * k + mainEl.scrollTop * .55; };
  function paintSky() {
    const o = !skyOn() ? 0 : regOpen() ? 1 : Math.max(0, 1 - mainEl.scrollTop / (innerHeight * .62));
    skyEl.style.opacity = o.toFixed(3); skyEl.style.transform = `translate3d(0,${-skyShift().toFixed(1)}px,0)`; KoiFX.sky(o);
  }
  const water = {
    pond: $('#water'), sky: skyEl,
    top() { if (!skyOn()) return 56; const hz = innerWidth > 640 ? 384 * Math.max(innerWidth / 1440, .66) : 290 * innerWidth / 390; return Math.max(regOpen() ? 0 : 56, hz - skyShift()); },
    cards: () => (regOpen() ? $$('#reg .rwrap') : $$('.view.on .sheet, .view.on [data-perch], .oracle-ui:not([hidden]) .lines')).filter(vis),
    dry: () => regOpen() ? [] : $$('.view.on [data-dry], .view.on .otop').filter(vis)
  };
  let mapT = 0, mapL = 0; const remap = () => { const n = Date.now(); clearTimeout(mapT); if (n - mapL > 160) { mapL = n; KoiFX.map(); } else mapT = setTimeout(remap, 170); };
  const refit = () => { paintSky(); KoiFX.scan(); remap(); };
  let rf = 0; const later = () => { if (!rf) rf = requestAnimationFrame(() => { rf = 0; refit(); }); };
  mainEl.addEventListener('scroll', () => { if (view === 'home') paintSky(); remap(); }, { passive: true });
  function startWater() {
    paintSky(); KoiFX.water(water); KoiFX.go(); refit();
    let rt, w0 = innerWidth, h0 = innerHeight; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 130) return refit(); w0 = innerWidth; h0 = innerHeight; KoiFX.water(water); refit(); }, 180); });
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  }
  addEventListener('pointerdown', e => {
    if (view !== 'oracle' || !e.target.closest || e.target.closest('.sheet,nav,header,.oracle-ui button,input,select,button,textarea,.modal,.v13m,#reg')) return;
    castLine();
  });

