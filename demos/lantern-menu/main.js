var rail = document.getElementById('rail');
var plate = document.getElementById('plate');
var trailGlow = document.getElementById('trailGlow');
var lanterns = Array.prototype.slice.call(document.querySelectorAll('.lantern'));

var selected = 0;
var lit = 0;
var dragging = false;

function centreY(el) {
  var plateRect = plate.getBoundingClientRect();
  var rect = el.getBoundingClientRect();
  return rect.top - plateRect.top + rect.height / 2;
}

function moveGlow(y) {
  trailGlow.style.transform = 'translateY(' + (y - 115) + 'px)';
  trailGlow.style.opacity = '1';
}

function setLit(index, fromDrag) {
  lit = index;
  lanterns.forEach(function (el, i) {
    el.classList.toggle('is-lit', i === index);
    var near = fromDrag && Math.abs(i - index) === 1;
    el.classList.toggle('is-near', near);
  });
  moveGlow(centreY(lanterns[index]));
}

function nearestIndex(clientY) {
  var best = 0;
  var bestDist = Infinity;
  lanterns.forEach(function (el, i) {
    var rect = el.getBoundingClientRect();
    var mid = rect.top + rect.height / 2;
    var dist = Math.abs(clientY - mid);
    if (dist < bestDist) {
      bestDist = dist;
      best = i;
    }
  });
  return best;
}

function commit() {
  if (selected !== lit) {
    selected = lit;
    if (navigator.vibrate) navigator.vibrate(12);
  }
  lanterns.forEach(function (el) { el.classList.remove('is-near'); });
}

rail.addEventListener('pointerdown', function (e) {
  e.preventDefault();
  dragging = true;
  if (rail.setPointerCapture) {
    try { rail.setPointerCapture(e.pointerId); } catch (err) {}
  }
  setLit(nearestIndex(e.clientY), true);
});

rail.addEventListener('pointermove', function (e) {
  if (!dragging) return;
  setLit(nearestIndex(e.clientY), true);
});

function endDrag() {
  if (!dragging) return;
  dragging = false;
  commit();
}

rail.addEventListener('pointerup', endDrag);
rail.addEventListener('pointercancel', endDrag);
rail.addEventListener('contextmenu', function (e) { e.preventDefault(); });

window.addEventListener('resize', function () {
  moveGlow(centreY(lanterns[selected]));
});

requestAnimationFrame(function () {
  setLit(0, false);
});
