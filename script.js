const bars = document.querySelectorAll('.equalizer span');
const button = document.getElementById('toggle');
let frame = null;
function animate(time) {
  bars.forEach((bar, index) => {
    const height = 16 + 64 * (Math.sin(time / 180 + index * 0.9) + 1) / 2;
    bar.style.height = `${height}px`;
  });
  frame = requestAnimationFrame(animate);
}
button.addEventListener('click', () => {
  if (frame === null) {
    frame = requestAnimationFrame(animate);
    button.textContent = 'Stop Animation';
    button.setAttribute('aria-pressed', 'true');
  } else {
    cancelAnimationFrame(frame);
    frame = null;
    bars.forEach(bar => bar.style.height = '16px');
    button.textContent = 'Start Animation';
    button.setAttribute('aria-pressed', 'false');
  }
});
