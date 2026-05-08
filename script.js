
  // Mobile menu
    function toggleMenu() {
        document.getElementById('mobileMenu').classList.toggle('open');
  }

  // Scroll to top
  window.addEventListener('scroll', () => {
    const st = document.getElementById('scrollTop');
    if (window.scrollY > 400) st.classList.add('visible');
    else st.classList.remove('visible');
  });

    // Toast
    function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }

  // Fade in observer
  const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                // Animate skill bars
                e.target.querySelectorAll('.skill-bar-fill').forEach(b => {
                    b.style.width = b.dataset.width;
                });
                // Animate counters
                e.target.querySelectorAll('.stat-num[data-target]').forEach(el => {
                    animateCounter(el);
                });
            }
        });
  }, {threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Also observe stat section directly
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
    const statObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.stat-num[data-target]').forEach(el => animateCounter(el));
            }
        });
    }, {threshold: 0.3 });
    statObs.observe(statsSection);
  }

    function animateCounter(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = true;
    const target = parseInt(el.dataset.target);
    const suffix = target > 10 ? '+' : '';
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
      if (start >= target) {start = target; clearInterval(timer); }
    el.textContent = Math.floor(start) + suffix;
    }, 16);
  }

    // Portfolio filter
    function filterPortfolio(btn, cat) {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.portfolio-item').forEach(item => {
      if (cat === 'all' || item.dataset.cat === cat) {
        item.style.display = 'flex';
    item.style.opacity = '0';
    item.style.transform = 'scale(0.9)';
        setTimeout(() => {item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
      } else {
        item.style.display = 'none';
      }
    });
  }
  document.querySelectorAll('.portfolio-item').forEach(item => {
        item.style.transition = 'opacity .3s, transform .3s';
  });

    // Testimonials slider
    let currentSlide = 0;
    const totalSlides = 4;

    function slideTestimonials(dir) {
        currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
    updateSlider();
  }

    function goToSlide(idx) {
        currentSlide = idx;
    updateSlider();
  }

    function updateSlider() {
    const track = document.getElementById('testimonialsTrack');
    const cardW = track.children[0].offsetWidth + 24;
    track.style.transform = `translateX(-${currentSlide * cardW}px)`;
    document.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
    });
  }

  // Auto-slide
  setInterval(() => slideTestimonials(1), 4000);

    // Contact form
    function submitForm() {
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg = document.getElementById('contactMessage').value.trim();
    if (!name || !email || !msg) {showToast('⚠️ Please fill all required fields!'); return; }
    showToast('✅ Message sent! We will contact you soon.');
    document.getElementById('contactName').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactMessage').value = '';
    document.getElementById('contactService').value = '';
  }

    // Newsletter
    function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email || !email.includes('@')) {showToast('⚠️ Please enter a valid email!'); return; }
    showToast('🎉 Subscribed! Check your inbox for updates.');
    document.getElementById('newsletterEmail').value = '';
  }

    // Active nav on scroll
    const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(s => {
      if (scrollPos >= s.offsetTop && scrollPos < s.offsetTop + s.offsetHeight) {
        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === '#' + s.id) a.classList.add('active');
        });
      }
    });
  });
