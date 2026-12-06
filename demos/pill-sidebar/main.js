const sidebar = document.getElementById('sidebar');
const toggler = document.getElementById('toggler');
const items = document.querySelectorAll('.item');

toggler.addEventListener('click', function () {
  sidebar.classList.toggle('collapsed');
  if (navigator.vibrate) navigator.vibrate(8);
});

items.forEach(function (item) {
  item.addEventListener('click', function () {
    items.forEach(function (other) {
      other.classList.remove('active');
    });
    item.classList.add('active');
    if (sidebar.classList.contains('collapsed')) {
      sidebar.classList.remove('collapsed');
    }
    if (navigator.vibrate) navigator.vibrate(6);
  });
});
