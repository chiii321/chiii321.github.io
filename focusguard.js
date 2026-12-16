const controls = document.querySelector('.switch');
const chart = document.querySelector('.comparison');
const camera = document.querySelector('.camera');
const buttons = controls.querySelectorAll('button');

function compare(rate) {
  chart.classList.toggle('by-rate', rate);
  chart.classList.toggle('by-time', !rate);
  document.querySelector('#metric').textContent = rate
    ? 'Frames per second · Longer is faster'
    : 'Mean time per frame · Shorter is faster';
  buttons[0].setAttribute('aria-pressed', !rate);
  buttons[1].setAttribute('aria-pressed', rate);
}

buttons.forEach((button, index) => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  compare(index === 1);
  camera.classList.add('sweep');
}));
camera.addEventListener('animationend', () => camera.classList.remove('sweep'));
compare(false);
controls.hidden = false;
