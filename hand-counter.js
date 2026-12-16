const diagram = document.querySelector('.hand');
const slider = document.querySelector('#angle');
const buttons = document.querySelectorAll('.switch button');

function selectPose(count) {
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i + 2 === count));
  for (const [finger, raised] of [['ring', count >= 3], ['little', count === 4]]) {
    diagram.querySelector('.' + finger).toggleAttribute('hidden', !raised);
    diagram.querySelector('.folded-' + finger).toggleAttribute('hidden', raised);
  }
  diagram.setAttribute('aria-label', 'Illustrated hand with ' + count + ' raised fingers and two direction arrows');
  document.querySelector('.count strong').textContent = count;
}

function rotateHand() {
  diagram.querySelector('.pose').setAttribute('transform', 'rotate(' + slider.value + ')');
  document.querySelector('output').value = slider.value + '°';
  slider.setAttribute('aria-valuetext', slider.value + ' degrees');
}

buttons.forEach((button, i) => button.addEventListener('click', () => selectPose(i + 2)));
slider.addEventListener('input', rotateHand);
rotateHand();
document.querySelector('.tools').hidden = false;
