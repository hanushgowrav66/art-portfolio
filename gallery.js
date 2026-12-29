(function () {
  var all = window.ART || [], shown = all, at = 0,
      grid = document.getElementById('grid'), filters = document.getElementById('filters'),
      view = document.getElementById('view'), big = view.querySelector('img'),
      caption = view.querySelector('figcaption');
  var empty = document.createElement('p');
  empty.className = 'empty'; empty.textContent = 'New pieces coming soon.';
  grid.after(empty);
  var names = { 'digital-art': 'Digital art', 'paint': 'Paintings', 'pencil-sketch': 'Pencil sketches' };
  function show(i) {
    at = (i + shown.length) % shown.length;
    var a = shown[at];
    big.src = a.src; big.alt = a.title; caption.textContent = a.title;
    if (a.note) { var s = document.createElement('small'); s.textContent = a.note; caption.appendChild(s); }
  }
  function draw() {
    grid.textContent = '';
    empty.hidden = shown.length > 0;
    shown.forEach(function (a, i) {
      var b = document.createElement('button'), img = document.createElement('img'), t = document.createElement('span');
      b.type = 'button';
      img.src = a.thumb; img.alt = a.title; img.loading = 'lazy'; img.width = a.w; img.height = a.h;
      t.textContent = a.title;
      b.appendChild(img); b.appendChild(t);
      b.addEventListener('click', function () { show(i); view.showModal(); });
      grid.appendChild(b);
    });
  }
  var types = Object.keys(names);
  ['all'].concat(types).forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = names[t] || 'All'; b.setAttribute('aria-pressed', t === 'all');
    b.addEventListener('click', function () {
      shown = t === 'all' ? all : all.filter(function (a) { return a.type === t; });
      [].forEach.call(filters.children, function (x) { x.setAttribute('aria-pressed', x === b); });
      draw();
    });
    filters.appendChild(b);
  });
  draw();
  view.addEventListener('click', function (e) {
    var step = e.target.getAttribute('data-step');
    if (e.target === view || step === '0') view.close();
    else if (step) show(at + Number(step));
  });
  view.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();
