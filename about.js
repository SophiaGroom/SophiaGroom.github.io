document.querySelectorAll('.photo-stack').forEach(gallery => {
  const photos = [...gallery.querySelectorAll('img')];
  const position = gallery.querySelector('.photo-position');
  let current = 0;
  gallery.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      photos[current].hidden = true;
      current = (current + Number(button.dataset.step) + photos.length) % photos.length;
      photos[current].hidden = false;
      position.textContent = (current + 1) + ' / ' + photos.length;
    });
  });
});
