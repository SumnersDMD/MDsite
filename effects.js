(() => {
  const bar = document.createElement('div');
  bar.className = 'md-scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'md-back-top';
  back.title = 'Back to top';
  back.setAttribute('aria-label', back.title);
  back.innerHTML = `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"
    stroke-linejoin="round"><path d="M5 11l7-7 7 7M12 4v16"/></svg>`;
  back.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.tabIndex = -1;
    document.body.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  });
  document.body.append(back);

  const mountains = document.querySelector('.mountain-strip');
  let pending = false;
  function paint() {
    pending = false;
    const root = document.documentElement;
    const range = root.scrollHeight - root.clientHeight;
    const y = Math.max(0, window.scrollY);
    back.hidden = range <= 0 || y < Math.min(250, range / 2);
    bar.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, y / range) : 0) + ')';
    if (mountains) {
      mountains.style.setProperty('--mountain-shift', Math.min(40, y * 0.22) + 'px');
    }
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  paint();

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('md-reveal');
      entry.target.addEventListener('animationend', () => {
        entry.target.classList.remove('md-reveal');
      }, { once: true });
    }
  });
  document.querySelectorAll('main > section, .site-footer').forEach(section => {
    if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
  });
})();
