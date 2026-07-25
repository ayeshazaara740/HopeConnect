document.addEventListener('DOMContentLoaded', () => {
  const featured = document.querySelector('#featuredCategories');
  const campaignList = document.querySelector('#campaignList');
  const searchInput = document.querySelector('input[placeholder="Search campaigns..."]');
  const categorySelect = document.querySelector('select');
  const entries = Object.entries(HOPECONNECT_CATEGORIES);

  const cardTemplate = ([key, category]) => {
    const percent = Math.min(100, Math.round((category.raised / category.goal) * 100));
    return `<article class="card glass campaign-card" data-category="${category.label.toLowerCase()}" data-search="${category.label} ${category.title} ${category.description}">
      <img src="${hopeImage(key)}" alt="${category.label}" loading="lazy" class="img-cover" />
      <div class="badge">${category.label}</div>
      <h3>${category.title}</h3>
      <p>${category.description}</p>
      <div class="progress"><span style="width:${percent}%"></span></div>
      <div class="section-title campaign-meta"><strong>₹${category.raised.toLocaleString()}</strong><span>${percent}% funded</span></div>
      <div class="hero-actions"><a class="btn btn-primary" href="/donate?category=${encodeURIComponent(category.slug)}">Donate</a><a class="btn btn-secondary" href="/campaign/${category.slug}">Read More</a></div>
    </article>`;
  };

  if (featured) {
    const featuredKeys = ['education', 'food', 'healthcare', 'women', 'environment', 'animals', 'disaster'];
    const featuredMarkup = featuredKeys.map((key) => cardTemplate([key, HOPECONNECT_CATEGORIES[key]])).join('');

    featured.innerHTML = `
      <div class="featured-carousel-shell">
        <div class="featured-carousel-controls">
          <button type="button" class="featured-carousel-arrow featured-carousel-arrow-prev" aria-label="Previous featured campaigns">
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <button type="button" class="featured-carousel-arrow featured-carousel-arrow-next" aria-label="Next featured campaigns">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
        <div class="featured-carousel-viewport">
          <div class="featured-carousel-track">${featuredMarkup}</div>
        </div>
        <div class="featured-carousel-dots"></div>
      </div>
    `;

    const shell = featured.querySelector('.featured-carousel-shell');
    const viewport = featured.querySelector('.featured-carousel-viewport');
    const track = featured.querySelector('.featured-carousel-track');
    const dots = featured.querySelector('.featured-carousel-dots');
    const realCards = Array.from(track.children);
    const cloneFirst = realCards[0].cloneNode(true);
    const cloneLast = realCards[realCards.length - 1].cloneNode(true);

    track.appendChild(cloneFirst);
    track.insertBefore(cloneLast, track.firstChild);

    const allCards = Array.from(track.children);
    let currentIndex = 1;
    let autoSlideId = null;
    let dragStartX = 0;
    let dragOffset = 0;
    let isDragging = false;

    const getVisibleCards = () => {
      if (window.innerWidth <= 767) return 1;
      if (window.innerWidth <= 1100) return 2;
      return 4;
    };

    const getSlideWidth = () => {
      const firstCard = track.querySelector('.campaign-card');
      if (!firstCard) return 0;
      const gap = parseFloat(getComputedStyle(track).gap || getComputedStyle(track).columnGap || 0);
      return firstCard.getBoundingClientRect().width + gap;
    };

    const setVisibleCards = () => {
      track.style.setProperty('--visible-cards', getVisibleCards());
    };

    const updateDots = () => {
      const activeDot = (currentIndex - 1 + realCards.length) % realCards.length;
      dots.innerHTML = realCards.map((_, index) => `<button type="button" class="featured-carousel-dot${index === activeDot ? ' active' : ''}" data-index="${index}"></button>`).join('');
    };

    const setActiveCard = () => {
      const activeIndex = (currentIndex - 1 + realCards.length) % realCards.length;
      realCards.forEach((card, index) => {
        card.classList.toggle('is-active', index === activeIndex);
      });
    };

    const updateTrack = (transition = 'smooth') => {
      const slideWidth = getSlideWidth();
      track.style.transition = transition === 'smooth' ? 'transform 0.55s ease' : 'none';
      track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
      setActiveCard();
    };

    const step = (direction) => {
      currentIndex += direction;
      updateTrack('smooth');
      updateDots();
    };

    const stopAutoSlide = () => {
      window.clearInterval(autoSlideId);
    };

    const startAutoSlide = () => {
      stopAutoSlide();
      autoSlideId = window.setInterval(() => step(1), 3800);
    };

    const handleBoundary = () => {
      if (currentIndex === 0) {
        currentIndex = realCards.length;
        updateTrack('none');
      } else if (currentIndex === allCards.length - 1) {
        currentIndex = 1;
        updateTrack('none');
      }
      updateDots();
      setActiveCard();
    };

    shell.addEventListener('mouseenter', stopAutoSlide);
    shell.addEventListener('mouseleave', startAutoSlide);

    featured.querySelector('.featured-carousel-arrow-prev').addEventListener('click', () => {
      stopAutoSlide();
      step(-1);
      startAutoSlide();
    });

    featured.querySelector('.featured-carousel-arrow-next').addEventListener('click', () => {
      stopAutoSlide();
      step(1);
      startAutoSlide();
    });

    dots.addEventListener('click', (event) => {
      const button = event.target.closest('.featured-carousel-dot');
      if (!button) return;
      stopAutoSlide();
      currentIndex = Number(button.dataset.index) + 1;
      updateTrack('smooth');
      updateDots();
      startAutoSlide();
    });

    viewport.addEventListener('pointerdown', (event) => {
      if (event.target.closest('a, button')) return;
      isDragging = true;
      dragStartX = event.clientX;
      dragOffset = 0;
      viewport.setPointerCapture(event.pointerId);
      stopAutoSlide();
      track.style.transition = 'none';
    });

    viewport.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      dragOffset = event.clientX - dragStartX;
      const slideWidth = getSlideWidth();
      track.style.transform = `translateX(calc(-${currentIndex * slideWidth}px + ${dragOffset}px))`;
    });

    const releaseDrag = () => {
      if (!isDragging) return;
      const threshold = Math.max(48, getSlideWidth() * 0.2);
      if (dragOffset <= -threshold) {
        step(1);
      } else if (dragOffset >= threshold) {
        step(-1);
      } else {
        updateTrack('smooth');
      }
      isDragging = false;
      dragOffset = 0;
      startAutoSlide();
    };

    viewport.addEventListener('pointerup', releaseDrag);
    viewport.addEventListener('pointerleave', releaseDrag);
    track.addEventListener('transitionend', handleBoundary);

    setVisibleCards();
    updateDots();
    updateTrack('none');
    startAutoSlide();
    window.addEventListener('resize', () => {
      setVisibleCards();
      updateTrack('none');
      updateDots();
    });
  }

  if (campaignList) {
    campaignList.innerHTML = entries.map(cardTemplate).join('');
    const filterCards = () => {
      const term = (searchInput?.value || '').trim().toLowerCase();
      const category = (categorySelect?.value || '').toLowerCase();
      document.querySelectorAll('.campaign-card').forEach((card) => {
        const matchesSearch = card.dataset.search.toLowerCase().includes(term);
        const matchesCategory = !category || card.dataset.category.includes(category.replace(' security', '').replace(' empowerment', ''));
        card.hidden = !(matchesSearch && matchesCategory);
      });
    };
    searchInput?.addEventListener('input', filterCards);
    categorySelect?.addEventListener('change', filterCards);
  }
});
