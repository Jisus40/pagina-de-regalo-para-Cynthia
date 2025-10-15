document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.open-button');
  const envelope = document.querySelector('#envelope');

  button.addEventListener('click', () => {
    const abierto = envelope.classList.contains('is-open');

    if (!abierto) {
      // Abrir carta
      envelope.classList.add('is-open');
      button.textContent = 'Cerrar carta';
      button.setAttribute('aria-expanded', true);
    } else {
      // Cerrar carta con animación inversa
      envelope.classList.add('closing');
      button.textContent = 'Abrir carta';
      button.setAttribute('aria-expanded', false);

      setTimeout(() => {
        envelope.classList.remove('is-open', 'closing');
      }, 500); // mismo tiempo que zoomOut
    }
  });
});
