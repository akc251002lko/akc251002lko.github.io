// Arun Kumar — Portfolio interactions

// Preloader
window.addEventListener('load', function () {
  setTimeout(function () {
    var pre = document.getElementById('preloader');
    if (pre) pre.classList.add('done');
  }, 500);
});
setTimeout(function () {
  var pre = document.getElementById('preloader');
  if (pre) pre.classList.add('done');
}, 2600);

// Typing effect for hero roles
var roles = ['UI/UX Designer', 'Frontend Developer', 'Interaction Designer', 'Motion Designer'];
var typedEl = document.getElementById('typed');
var roleIndex = 0;
var charIndex = 0;
var deleting = false;

function typeLoop() {
  if (!typedEl) return;
  var word = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typedEl.textContent = word.slice(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1700);
      return;
    }
    setTimeout(typeLoop, 75);
  } else {
    charIndex--;
    typedEl.textContent = word.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 320);
      return;
    }
    setTimeout(typeLoop, 38);
  }
}
typeLoop();

// Reveal on scroll
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

// Animated counters
function animateCount(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  var start = null;
  var duration = 1600;
  function step(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-IN');
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var countObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.count').forEach(function (el) { countObserver.observe(el); });

// Skill bars
var barObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var fill = entry.target;
      fill.style.width = fill.getAttribute('data-level') + '%';
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.bar-fill').forEach(function (el) { barObserver.observe(el); });

// Navbar state, scroll progress, back-to-top
var nav = document.getElementById('topnav');
var progress = document.getElementById('scrollProgress');
var toTop = document.getElementById('toTop');

function onScroll() {
  var y = window.scrollY;
  if (nav) nav.classList.toggle('scrolled', y > 30);
  if (toTop) toTop.classList.toggle('show', y > 600);
  if (progress) {
    var height = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = height > 0 ? y / height : 0;
    progress.style.transform = 'scaleX(' + ratio + ')';
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (toTop) {
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Active nav link per section
var sectionIds = ['home', 'about', 'skills', 'work', 'process', 'education', 'contact'];
var navLinks = document.querySelectorAll('.nav-link');
var sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sectionIds.forEach(function (id) {
  var section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

// Mobile menu
var navToggle = document.getElementById('navToggle');
var navLinksBox = document.getElementById('navLinks');
if (navToggle && navLinksBox) {
  navToggle.addEventListener('click', function () {
    var open = navLinksBox.classList.toggle('open');
    navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  navLinksBox.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinksBox.classList.remove('open');
      navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

// Pointer-only enhancements (mouse / trackpad)
var finePointer = window.matchMedia('(pointer: fine)').matches;

if (finePointer) {
  // Custom cursor with a trailing ring
  var dot = document.getElementById('cursorDot');
  var ring = document.getElementById('cursorRing');
  var mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;
  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) dot.style.transform = 'translate(' + (mouseX - 3.5) + 'px,' + (mouseY - 3.5) + 'px)';
  });
  (function ringLoop() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    if (ring) ring.style.transform = 'translate(' + (ringX - 18) + 'px,' + (ringY - 18) + 'px)';
    requestAnimationFrame(ringLoop);
  })();

  // Magnetic buttons
  document.querySelectorAll('.btn-primary, .btn-nav').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + x * 0.18 + 'px,' + y * 0.28 + 'px)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });

  // 3D tilt on work cards and the photo frame
  document.querySelectorAll('.work-card, .photo-frame').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(900px) rotateY(' + px * 7 + 'deg) rotateX(' + (-py * 7) + 'deg)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  // Spotlight glow that follows the pointer on cards
  document.querySelectorAll('.skill-card, .service-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
    });
  });
}

// Contact form -> opens the visitor's email app, addressed to Arun
var form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('cfName').value.trim();
    var email = document.getElementById('cfEmail').value.trim();
    var msg = document.getElementById('cfMsg').value.trim();
    var subject = encodeURIComponent('Portfolio enquiry from ' + name);
    var body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = 'mailto:akc251002lko@gmail.com?subject=' + subject + '&body=' + body;
  });
}
