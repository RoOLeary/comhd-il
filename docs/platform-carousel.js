export function initPlatformCarousel() {
  document.querySelectorAll('[data-carousel]').forEach(root => {
    const track = root.querySelector('[data-carousel-track]');
    if (!track) return;
    const cards = [...track.children];
    if (cards.length < 2) return;

    const dots = document.createElement('div');
    dots.className = 'platform-dots';
    dots.setAttribute('aria-hidden', 'true');

    const buttons = cards.map((card, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Slide ${i + 1}`);
      btn.addEventListener('click', () => {
        card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      });
      dots.appendChild(btn);
      return btn;
    });

    track.after(dots);

    const sync = () => {
      const left = track.scrollLeft;
      let active = 0;
      let best = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - left);
        if (dist < best) {
          best = dist;
          active = i;
        }
      });
      buttons.forEach((btn, i) => btn.classList.toggle('is-active', i === active));
    };

    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });
}
