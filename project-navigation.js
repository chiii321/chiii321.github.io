// Remember the last detail page even when following “Next project” or Back.
window.addEventListener('pageshow', () => {
  try {
    sessionStorage.setItem('portfolio.project', location.pathname.split('/').pop());
  } catch {
    // Storage can be disabled for local files. Plain links still work.
  }
});
