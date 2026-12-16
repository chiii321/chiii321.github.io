const files = [...document.querySelectorAll('.files a')];
const previews = document.querySelectorAll('.preview > div');
function selectFile(index) {
  files.forEach((link, n) => {
    // Arrow keys select a file. Tab goes straight to that file's preview.
    link.tabIndex = n === index ? 0 : -1;
    if (n === index) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    previews[n].hidden = n !== index;
  });
}
if (files.length) {
  const projects = document.querySelector('#projects');
  // The first fragment jump must finish before in-page smooth scrolling starts.
  window.addEventListener('pageshow', () => {
    requestAnimationFrame(() => {
      document.documentElement.classList.add('smooth-navigation');
      if (!(location.hash === '#projects' || history.state?.project)) return;
      // History restores and local files don't always get a browser transition.
      if (CSS.supports('selector(:active-view-transition)') &&
          document.documentElement.matches(':active-view-transition')) return;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        projects.classList.add('returning');
      }
    });
  });
  projects.addEventListener('animationend', event => {
    if (event.animationName === 'page-back') projects.classList.remove('returning');
  });
  window.addEventListener('pagehide', () => projects.classList.remove('returning'));
  let previous = history.state?.project;
  if (!previous && location.hash === '#projects') {
    try { previous = sessionStorage.getItem('portfolio.project'); } catch {}
  }
  const selected = files.findIndex(link => link.getAttribute('href') === previous);
  selectFile(Math.max(0, selected));
  projects.addEventListener('click', event => {
    const link = event.target.closest('.files a, .preview a');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    history.replaceState({...history.state, project: link.getAttribute('href')}, '');
  });
  files.forEach((link, i) => {
    // A touch has no hover state. Preview on first tap, open on the next.
    let previewTap = false;
    link.addEventListener('pointerdown', event => {
      previewTap = event.pointerType === 'touch' && !link.hasAttribute('aria-current');
    });
    link.addEventListener('click', event => {
      if (previewTap && event.detail > 0) {
        event.preventDefault();
        selectFile(i);
      }
      previewTap = false;
    });
    // Scrolling to the index can put a different row under a stationary pointer.
    link.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse' && (e.movementX || e.movementY) &&
          !link.hasAttribute('aria-current')) selectFile(i);
    });
    link.addEventListener('focus', () => selectFile(i));
    link.addEventListener('keydown', event => {
      const delta = {ArrowDown:1, ArrowUp:-1}[event.key];
      if (!delta) return;
      event.preventDefault();
      files[(i + delta + files.length) % files.length].focus();
    });
  });
  document.querySelector('.start').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    selectFile(0);
  });
}

// Observe the middle of the viewport so anchors, scrolling and Back all agree.
// Keep content visible by default, including when scripting is unavailable.
if ('IntersectionObserver' in window) {
  const nav = document.querySelectorAll('header nav a');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const section = entry.target;
      const active = entry.intersectionRatio >= .5;
      section.classList.toggle('in-view', active);
      if (!active) continue;
      for (const link of nav) {
        if (link.hash === '#' + section.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, {threshold: .5});
  document.querySelectorAll('.landing, main > section').forEach(section => observer.observe(section));
}
const flow = document.querySelector('.mini-flow');
if (flow) {
  const trace = document.querySelector('.inuvair button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function respectMotion() {
    trace.hidden = reduced.matches;
    if (reduced.matches) flow.classList.remove('tracing');
  }
  respectMotion();
  reduced.addEventListener('change', respectMotion);
  trace.addEventListener('click', () => {
    flow.classList.remove('tracing');
    // Restart the pulse even if it was already playing.
    void flow.offsetWidth;
    flow.classList.add('tracing');
  });
  flow.lastElementChild.addEventListener('animationend', () => flow.classList.remove('tracing'));

  const metric = document.querySelector('.focusguard button');
  metric.hidden = false;
  metric.addEventListener('click', () => {
    const fps = document.querySelector('.mini-chart').classList.toggle('show-fps');
    metric.textContent = fps ? 'Show ms' : 'Show FPS';
  });

  const rotate = document.querySelector('.hand-counter button');
  rotate.hidden = false;
  let degrees = 0;
  rotate.addEventListener('click', () => {
    degrees = (degrees + 90) % 270;
    document.querySelector('.preview .pose').style.transform = 'rotate(' + degrees + 'deg)';
    document.querySelector('.mini-count span').textContent = degrees + '°';
    rotate.textContent = degrees === 180 ? 'Reset' : 'Rotate 90°';
  });
}
