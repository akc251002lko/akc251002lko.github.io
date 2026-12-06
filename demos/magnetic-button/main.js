const ribbon = document.getElementById('ribbon');
const btnWrap = document.getElementById('btnWrap');
const magnetBtn = document.getElementById('magnetBtn');
const btnShadow = document.getElementById('btnShadow');

const MAX_PULL = 52;
const PULL_RATIO = 0.45;

let dragging = false;
let homeX = 0;
let homeY = 0;

let x = 0;
let y = 0;
let vx = 0;
let vy = 0;
let targetX = 0;
let targetY = 0;
let pressScale = 1;
let rafId = null;

function clampPull(dx, dy) {
  const dist = Math.hypot(dx, dy);
  if (dist > MAX_PULL) {
    const ratio = MAX_PULL / dist;
    return [dx * ratio, dy * ratio];
  }
  return [dx, dy];
}

function applyTransform() {
  btnWrap.style.transform = 'translate(' + x + 'px, ' + y + 'px) scale(' + pressScale + ')';
  const dist = Math.hypot(x, y);
  const shadowShift = x * 0.35;
  const shadowScale = 1 - dist / 320;
  btnShadow.style.transform = 'translateX(' + shadowShift + 'px) scale(' + shadowScale + ')';
  btnShadow.style.opacity = String(1 - dist / 160);
}

function loop() {
  if (dragging) {
    vx = (targetX - x) * 0.4;
    vy = (targetY - y) * 0.4;
    x += vx;
    y += vy;
  } else {
    vx += -x * 0.14;
    vy += -y * 0.14;
    vx *= 0.8;
    vy *= 0.8;
    x += vx;
    y += vy;
    if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1 && Math.abs(vx) < 0.1 && Math.abs(vy) < 0.1) {
      x = 0;
      y = 0;
      vx = 0;
      vy = 0;
      applyTransform();
      rafId = null;
      return;
    }
  }
  applyTransform();
  rafId = requestAnimationFrame(loop);
}

function startLoop() {
  if (rafId === null) {
    rafId = requestAnimationFrame(loop);
  }
}

function pointerPos(e) {
  return [e.clientX, e.clientY];
}

ribbon.addEventListener('pointerdown', function (e) {
  const rect = btnWrap.getBoundingClientRect();
  homeX = rect.left + rect.width / 2 - x;
  homeY = rect.top + rect.height / 2 - y;
  dragging = true;
  ribbon.setPointerCapture(e.pointerId);
  const pos = pointerPos(e);
  const pulled = clampPull((pos[0] - homeX) * PULL_RATIO, (pos[1] - homeY) * PULL_RATIO);
  targetX = pulled[0];
  targetY = pulled[1];
  startLoop();
});

ribbon.addEventListener('pointermove', function (e) {
  if (!dragging) return;
  const pos = pointerPos(e);
  const pulled = clampPull((pos[0] - homeX) * PULL_RATIO, (pos[1] - homeY) * PULL_RATIO);
  targetX = pulled[0];
  targetY = pulled[1];
});

function endDrag() {
  if (!dragging) return;
  dragging = false;
  magnetBtn.classList.remove('pressed');
  pressScale = 1;
  startLoop();
}

ribbon.addEventListener('pointerup', endDrag);
ribbon.addEventListener('pointercancel', endDrag);

magnetBtn.addEventListener('pointerdown', function () {
  magnetBtn.classList.add('pressed');
  pressScale = 0.92;
  applyTransform();
  if (navigator.vibrate) navigator.vibrate(8);
});

magnetBtn.addEventListener('pointerup', function () {
  magnetBtn.classList.remove('pressed');
  pressScale = 1;
  applyTransform();
});
