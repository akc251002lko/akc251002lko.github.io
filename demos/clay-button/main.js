var puffBtn = document.getElementById('puffBtn');
var puffShadow = document.getElementById('puffShadow');
var burstLayer = document.getElementById('burstLayer');

var HOLD_TIME = 1100;
var progress = 0;
var holding = false;
var done = false;
var rafId = null;
var lastTime = 0;

function applyInflate(now) {
  var eased = 1 - (1 - progress) * (1 - progress);
  var base = 1 + eased * 0.45;
  var wob = Math.sin(now / 55) * 0.03 * progress;
  var sx = base * (1 + wob);
  var sy = base * (1 - wob);
  puffBtn.style.transform = 'scale(' + sx.toFixed(3) + ', ' + sy.toFixed(3) + ')';
  puffBtn.style.borderRadius = (60 + progress * 60) + 'px';
  puffShadow.style.transform = 'scale(' + (1 + eased * 0.55).toFixed(3) + ', 1)';
  puffShadow.style.opacity = String(1 - eased * 0.35);
}

function tick(now) {
  if (!lastTime) lastTime = now;
  var dt = now - lastTime;
  lastTime = now;

  if (holding && !done) {
    progress += dt / HOLD_TIME;
    if (progress >= 1) {
      progress = 1;
      applyInflate(now);
      pop();
      rafId = null;
      lastTime = 0;
      return;
    }
    applyInflate(now);
    rafId = requestAnimationFrame(tick);
  } else if (!done && progress > 0) {
    progress -= dt / 450;
    if (progress <= 0) {
      progress = 0;
      applyInflate(now);
      puffBtn.style.transform = '';
      puffBtn.style.borderRadius = '';
      puffShadow.style.transform = '';
      puffShadow.style.opacity = '';
      rafId = null;
      lastTime = 0;
      return;
    }
    applyInflate(now);
    rafId = requestAnimationFrame(tick);
  } else {
    rafId = null;
    lastTime = 0;
  }
}

function startLoop() {
  if (rafId === null) {
    lastTime = 0;
    rafId = requestAnimationFrame(tick);
  }
}

function spawnBurst() {
  var colours = ['#e8a06a', '#f2c894', '#a8d5b5', '#e88ca0', '#f6e3c8', '#c97e4e'];
  for (var i = 0; i < 14; i++) {
    var bit = document.createElement('div');
    bit.className = 'burst-bit';
    var size = 7 + Math.random() * 9;
    bit.style.width = size + 'px';
    bit.style.height = size + 'px';
    bit.style.margin = (-size / 2) + 'px 0 0 ' + (-size / 2) + 'px';
    bit.style.background = colours[i % colours.length];
    burstLayer.appendChild(bit);
    var angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    var dist = 95 + Math.random() * 65;
    var dx = Math.cos(angle) * dist;
    var dy = Math.sin(angle) * dist - 18;
    var anim = bit.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(0.2)', opacity: 0 }
    ], { duration: 620 + Math.random() * 260, easing: 'cubic-bezier(0.17, 0.67, 0.35, 1)' });
    anim.onfinish = (function (el) {
      return function () { el.remove(); };
    })(bit);
  }
}

function pop() {
  done = true;
  holding = false;
  puffBtn.style.transform = '';
  puffBtn.style.borderRadius = '';
  puffShadow.style.transform = '';
  puffShadow.style.opacity = '';
  puffBtn.classList.add('done');
  puffBtn.classList.add('popped');
  spawnBurst();
  if (navigator.vibrate) navigator.vibrate(35);
}

function resetPuff() {
  done = false;
  progress = 0;
  puffBtn.classList.remove('done');
  puffBtn.classList.remove('popped');
  puffBtn.style.transform = '';
  puffBtn.style.borderRadius = '';
}

puffBtn.addEventListener('pointerdown', function (e) {
  e.preventDefault();
  if (done) {
    resetPuff();
    return;
  }
  holding = true;
  startLoop();
});

function releaseHold() {
  if (holding) {
    holding = false;
    startLoop();
  }
}

puffBtn.addEventListener('pointerup', releaseHold);
puffBtn.addEventListener('pointercancel', releaseHold);
puffBtn.addEventListener('pointerleave', releaseHold);
puffBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
