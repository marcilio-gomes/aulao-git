const luz = document.querySelector('.luz'); // precisa especificar o seletor, tipo . ou #

window.addEventListener('mousemove', (e) => {
  luz.style.setProperty('--x', e.clientX + 'px');
  luz.style.setProperty('--y', e.clientY + 'px');
});
