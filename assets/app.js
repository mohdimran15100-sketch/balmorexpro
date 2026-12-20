document.querySelector('.menu')?.addEventListener('click',()=>document.querySelector('.links')?.classList.toggle('open'));

// Preserve meaningful labels when the supplier blocks embedded images.
for (const image of document.querySelectorAll('img[src^="https://www.balmorex.pro/"]')) {
  function showLabel() {
    if (image.closest('.ing-card')) {
      image.remove(); // Each ingredient already has a visible name.
      return;
    }
    const label = document.createElement('strong');
    label.textContent = 'Balmorex Pro · Relief & Recovery Cream';
    label.style.cssText = 'display:block;padding:2rem;text-align:center;font-size:1.4rem';
    image.replaceWith(label);
  }
  image.addEventListener('error', showLabel, { once: true });
  if (image.complete && !image.naturalWidth) showLabel();
}
