if (window.AOS) {
  AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });
}

if (window.gsap) {
  const heroTitle = document.querySelector('.hero h1');
  const heroCopy = document.querySelectorAll('.hero p, .hero-actions');
  const cards = document.querySelectorAll('.card');

  if (heroTitle) {
    gsap.from(heroTitle, { y: 30, opacity: 0, duration: 1.1, ease: 'power3.out' });
  }

  if (heroCopy.length) {
    gsap.from(heroCopy, { y: 20, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
  }

  if (cards.length) {
    gsap.from(cards, { y: 20, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.3 });
  }
}

const counters = document.querySelectorAll('[data-count]');
if (counters.length) {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count || 0);
    let current = 0;
    const step = Math.max(1, Math.round(target / 70));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = `${target.toLocaleString()}+`;
        clearInterval(interval);
      } else {
        counter.textContent = `${current.toLocaleString()}+`;
      }
    }, 20);
  });
}
