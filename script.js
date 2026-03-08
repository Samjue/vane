$(document).ready(function () {

  // Generar lluvia de corazones al cargar
  generateHeartsRain();

  // Handler único: evita doble clic
  $('.valentines-day').one('click', function () {
    var $vday = $(this);

    // Deshabilitar clicks adicionales
    $vday.css('pointer-events', 'none');

    // Animación de caída del sobre
    $('.envelope').css({
      'animation'         : 'fall 1.1s ease-in forwards',
      '-webkit-animation' : 'fall 1.1s ease-in forwards'
    });

    // Desvanece el sobre y luego muestra la carta
    $('.envelope').fadeOut(1000, function () {
      $vday.find('.heart, .text, .front, .seal, .click-hint').fadeOut(250, function () {
        mostrarCarta();
      });
    });
  });

  /* ------------------------------------------
     Muestra la carta con animación de escala
  ------------------------------------------ */
  function mostrarCarta() {
    $('#card').css({
      visibility : 'visible',
      opacity    : 0,
      transform  : 'translate(-50%, -50%) scale(0.08)'
    });

    $('#card').animate({ opacity: 1 }, {
      duration : 900,
      easing   : 'swing',
      step     : function (now, fx) {
        var scale = 0.08 + fx.pos * 0.92;  // de 0.08 → 1
        $(this).css('transform', 'translate(-50%, -50%) scale(' + scale + ')');
      },
      complete : function () {
        $(this).css('transform', 'translate(-50%, -50%) scale(1)');
      }
    });
  }

  /* ------------------------------------------
     Genera la lluvia de corazones
  ------------------------------------------ */
  function generateHeartsRain() {
    var container = document.getElementById('heartsRain');

    // Mezclamos ♥ (símbolo de texto que acepta color CSS) con distintos tonos
    var symbols = ['♥', '♡', '✿', '❀', '♥', '♡', '✿', '❀'];
    var colors  = [
      '#e01911', '#8e44ad', '#ff6b9d',
      '#9b59b6', '#c0392b', '#ff6b6b',
      '#6c3483', '#ff1744', '#d63031'
    ];

    var total = 40;

    for (var i = 0; i < total; i++) {
      var el = document.createElement('span');
      el.className   = 'rain-heart';
      el.textContent = symbols[i % symbols.length];

      var size    = (Math.random() * 26 + 8)   + 'px';   // 8px – 34px
      var left    = (Math.random() * 100)       + '%';
      var dur     = (Math.random() * 8  + 5)   + 's';    // 5s – 13s
      var delay   = '-' + (Math.random() * 12) + 's';    // desfase negativo → aparecen de inmediato
      var color   = colors[Math.floor(Math.random() * colors.length)];
      var opacity = (Math.random() * 0.45 + 0.35).toFixed(2); // 0.35 – 0.8

      el.style.fontSize         = size;
      el.style.left             = left;
      el.style.color            = color;
      el.style.opacity          = opacity;
      el.style.animationDuration = dur;
      el.style.animationDelay   = delay;

      container.appendChild(el);
    }
  }

});
