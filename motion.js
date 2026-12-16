// The first frame is a still unless motion is welcome and the example is visible.
(() => {
  const film = document.querySelector('.motion video');
  const control = film.nextElementSibling;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let requested = !reduce.matches, visible = false;
  function label() {
    control.textContent = film.paused ? '▶' : 'Ⅱ';
    control.setAttribute('aria-label', (film.paused ? 'Play' : 'Pause') + ' work animation');
  }
  function sync() {
    if (requested && visible && !document.hidden) film.play().catch(label);
    else film.pause();
  }
  control.hidden = false;
  control.addEventListener('click', () => { requested = film.paused; sync(); });
  film.addEventListener('play', label);
  film.addEventListener('pause', label);
  film.addEventListener('ended', () => { requested = false; label(); });
  reduce.addEventListener('change', () => { requested = !reduce.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(film);
})();
