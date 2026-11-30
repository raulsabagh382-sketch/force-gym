// Force Training — interacciones del sitio
(function () {
  'use strict';

  // ⚠️ Número de WhatsApp del gym: código de país (54) + 9 + característica + número, sin espacios ni "+".
  var WA_NUMBER = '5493854492121';
  var WA_GENERAL = 'Hola Force Training! Quiero info para empezar a entrenar.';

  function waLink(msg) {
    return 'https://wa.me/' + WA_NUMBER + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }

  // Links de WhatsApp: data-wa="general" usa el mensaje general; cualquier otro texto se usa tal cual.
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var msg = a.getAttribute('data-wa');
    a.href = waLink(msg === 'general' ? WA_GENERAL : msg);
  });

  // Año del footer
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Menú móvil
  var toggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      mobileNav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setOpen(false);
    });
  }

  // FAQ: una pregunta abierta a la vez
  var faqItems = document.querySelectorAll('.faq details');
  faqItems.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqItems.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // Formulario de clase de prueba → WhatsApp
  var form = document.getElementById('trial-form');
  var success = document.getElementById('trial-success');
  if (!form || !success) return;

  var nombre = document.getElementById('ft-nombre');
  var tel = document.getElementById('ft-tel');

  function setError(input, msg) {
    var el = document.getElementById(input.getAttribute('aria-describedby'));
    if (el) el.textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    var ok = true;
    if (nombre.value.trim().length < 2) {
      setError(nombre, 'Poné tu nombre.');
      ok = false;
    } else setError(nombre, '');
    var digits = tel.value.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setError(tel, 'Revisá el número: tiene que tener al menos 8 dígitos.');
      ok = false;
    } else setError(tel, '');
    return ok;
  }

  [nombre, tel].forEach(function (input) {
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  function buildMessage() {
    var data = new FormData(form);
    var lines = ['Hola Force! Quiero reservar la clase de prueba.'];
    var add = function (label, key) {
      var v = (data.get(key) || '').toString().trim();
      if (v) lines.push(label + ': ' + v);
    };
    add('Nombre', 'nombre');
    add('WhatsApp', 'tel');
    add('Tipo de entrenamiento', 'tipo');
    add('Día preferido', 'dia');
    add('Horario', 'horario');
    add('Objetivo', 'objetivo');
    add('A tener en cuenta', 'notas');
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }
    var link = waLink(buildMessage());
    window.open(link, '_blank', 'noopener');
    document.getElementById('success-wa').href = link;
    document.getElementById('success-name').textContent = nombre.value.trim().split(/\s+/)[0] || 'listo';
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  document.getElementById('trial-reset').addEventListener('click', function () {
    form.reset();
    [nombre, tel].forEach(function (i) { setError(i, ''); });
    success.hidden = true;
    form.hidden = false;
    nombre.focus();
  });
})();
