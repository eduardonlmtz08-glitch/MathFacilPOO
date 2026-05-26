// ==========================================
//  MatemáticasFácil - JavaScript Principal
//  Archivo: app.js
// ==========================================

// Agrega la clase "visible" cuando la página cargue (para animaciones)
document.addEventListener('DOMContentLoaded', function () {
  document.body.classList.add('cargado');

  // Animación de entrada para las tarjetas
  const cards = document.querySelectorAll('.card, .tema-card, .acerca-card');
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.style.opacity = '1';
        entrada.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(function (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observador.observe(card);
  });
});
