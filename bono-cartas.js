/* Bono 15 en la web del Kit (1/12/2026): «Calendario Glow Up 2027 · 30 cartas».
   Copia la tarjeta del Bono 13, la pone después del Bono 14 y pasa los contadores de 14 a 15 bonos
   (y de 11 a 12 bonos digitales). Para sacarlo: borrar este archivo y su <script> en index.html. */
(function () {
  if (window.__bonoCartas) return; window.__bonoCartas = 1;
  var IMG = '/bono-cartas.webp?v=1';
  var LIS = [
    '30 cartitas, una por día: la tocás, se da vuelta, rompés el sello y adentro está la consigna explicada paso a paso.',
    '6 meditaciones guiadas mías, tu rueda de la vida, tu fondo de pantalla 2027 y un ritual para soltar el 2026.',
    'Al final se arma tu propio Diario de Manifestación 2027 en PDF, con tu nombre y todo lo que escribiste.'
  ];

  function pill(n) {
    return [].slice.call(document.querySelectorAll('.bono-pill')).filter(function (p) { return p.textContent.trim().indexOf('BONO ' + n) === 0; })[0];
  }
  function visible(el) { el.style.opacity = '1'; el.style.transform = 'none'; }

  function ponerTarjeta() {
    if (document.getElementById('bono-cartas')) return true;
    var p13 = pill(13), p14 = pill(14);
    if (!p13 || !p14) return false;
    var base = p13.closest('article'), ancla = p14.closest('article');
    var a = base.cloneNode(true);
    a.id = 'bono-cartas';
    visible(a);
    a.querySelectorAll('.product-media,.bonus-value-circle,li,.tick').forEach(visible);
    var img = a.querySelector('img.product-mockup');
    if (img) { img.src = IMG; img.alt = 'Calendario Glow Up 2027 de RomiManifiesta: 30 cartas con sello para abrir una por día'; img.removeAttribute('srcset'); }
    var s = a.querySelector('.bonus-value-circle s'); if (s) s.textContent = '27';
    a.querySelector('.bono-pill').textContent = 'BONO 15 · NUEVO';
    a.querySelector('h3').textContent = 'Calendario Glow Up 2027: 30 cartas para tu nuevo año';
    a.querySelector('.resolves').textContent = 'Querés empezar el año distinta, pero diciembre se te pasa volando y llegás a enero sin haber cerrado nada.';
    var lis = a.querySelectorAll('.check-list li');
    lis.forEach(function (li, i) {
      if (!LIS[i]) { li.remove(); return; }
      var t = li.querySelector('.tick');
      li.textContent = ''; if (t) li.appendChild(t); li.appendChild(document.createTextNode(LIS[i]));
    });
    ancla.parentNode.insertBefore(a, ancla.nextSibling);
    return true;
  }

  function contadores() {
    var sel = ['.bonuses-promise', '.purchase-note'];
    document.querySelectorAll('h3').forEach(function (h) { if (/bonos de regalo/.test(h.textContent)) sel.push(h); });
    sel.forEach(function (q) {
      var els = typeof q === 'string' ? document.querySelectorAll(q) : [q];
      [].forEach.call(els, function (el) {
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { if (w.currentNode.nodeValue.trim() === '14') w.currentNode.nodeValue = w.currentNode.nodeValue.replace('14', '15'); }
      });
    });
    document.querySelectorAll('.ticket-line span').forEach(function (s) { if (s.textContent.trim() === '11 bonos digitales') s.textContent = '12 bonos digitales'; });
  }

  // La página se arma con JS: reintento unos segundos hasta que aparezcan los bonos (y por si se vuelve a dibujar).
  var veces = 0, t = setInterval(function () {
    ponerTarjeta(); contadores();
    if (++veces > 40) clearInterval(t);
  }, 500);
})();
