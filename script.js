// Gestión del retrato: conserva la imagen sin JavaScript y activa la alternativa si falla.
'use strict';
document.querySelectorAll('.portrait-frame img').forEach((image) => {
  const figure = image.closest('.portrait');
  const sync = () => figure.classList.toggle('has-photo', image.naturalWidth > 0);
  image.addEventListener('load', sync);
  image.addEventListener('error', sync);
  if (image.complete) sync();
});
