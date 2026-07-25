document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!document.querySelector('.lightbox')) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close image preview"><i class="fa-solid fa-xmark"></i></button><img alt="Expanded impact image">';
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.closest('.lightbox-close')) lightbox.classList.remove('is-open');
    });
  }

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  document.addEventListener('click', (event) => {
    const image = event.target.closest('[data-lightbox], .gallery-grid img, .impact-gallery img, .category-gallery img');
    if (!image || !lightbox || !lightboxImage) return;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add('is-open');
  });

  const footer = document.querySelector('.footer');
  if (footer) {
    const footerGrid = footer.querySelector('.footer-grid');
    if (footerGrid && !footerGrid.querySelector('.newsletter-form')) {
      footerGrid.insertAdjacentHTML('beforeend', '<div><h4>Newsletter</h4><p>Occasional stories from the HopeConnect community.</p><form class="newsletter-form"><input class="input" type="email" placeholder="Your email" aria-label="Your email" required><button class="btn btn-primary" type="submit" aria-label="Subscribe"><i class="fa-solid fa-arrow-right"></i></button></form></div>');
    }
    if (!footer.querySelector('.footer-bottom')) {
      footer.insertAdjacentHTML('beforeend', '<div class="container footer-bottom"><span>© 2026 HopeConnect. Demo platform for portfolio and educational use.</span></div>');
    }
  }

  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button');
      if (button) button.innerHTML = '<i class="fa-solid fa-check"></i>';
      form.querySelector('input').value = '';
      form.insertAdjacentHTML('afterend', '<small class="muted">You are on the HopeConnect list.</small>');
    });
  });

  if (!document.querySelector('.back-home-btn') && window.location.pathname !== '/') {
    const backHome = document.createElement('a');
    backHome.href = '/';
    backHome.className = 'back-home-btn';
    backHome.setAttribute('aria-label', 'Back home');
    backHome.innerHTML = '<i class="fa-solid fa-house"></i>';
    document.body.appendChild(backHome);
  }

  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (backToTop && !backToTop.closest('.footer-bottom')) backToTop.style.display = window.scrollY > 400 ? 'inline-flex' : 'none';
  };

  window.addEventListener('scroll', updateProgress);
  updateProgress();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.style.display === 'flex';
      navLinks.style.display = isOpen ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '70px';
      navLinks.style.right = '1rem';
      navLinks.style.padding = '1rem';
      navLinks.style.background = 'rgba(255,255,255,0.97)';
      navLinks.style.borderRadius = '16px';
      navLinks.style.gap = '0.8rem';
      navLinks.style.boxShadow = '0 16px 40px rgba(84,74,62,0.12)';
    });
  }

  document.querySelectorAll('a[href="#"]').forEach((link, index) => {
    const label = (link.getAttribute('aria-label') || link.textContent || '').toLowerCase();
    const isSocialLink = link.closest('.social-links');

    if (isSocialLink) {
      const destinations = ['https://www.linkedin.com', 'https://x.com', 'https://www.instagram.com'];
      link.href = destinations[index] || destinations[0];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      return;
    }

    if (label.includes('create campaign')) {
      link.href = '/admin';
    } else if (label.includes('edit campaigns')) {
      link.href = '/campaigns';
    } else if (label.includes('contact messages')) {
      link.href = '/contact';
    } else if (label.includes('export reports')) {
      link.href = '/admin';
    } else {
      link.href = '/';
    }
  });

  document.querySelectorAll('.fade-up').forEach((el, index) => {
    setTimeout(() => el.classList.add('reveal-visible'), 120 * index);
  });
});
