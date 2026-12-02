const workCards = document.querySelectorAll('.work-card');

if (workCards.length && 'IntersectionObserver' in window) {
  const revealThreshold = 0.65;
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, intersectionRatio }) => {
      target.classList.toggle('is-in-view', intersectionRatio >= revealThreshold);
    });
  }, { threshold: revealThreshold });

  workCards.forEach((card) => cardObserver.observe(card));
}

const portrait = document.querySelector('.hero-photo img');
const projectImages = document.querySelectorAll('.work-card-image, .archive-image');

if (portrait || projectImages.length) {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let animationFrame = null;

  function updateImageScales() {
    animationFrame = null;

    const viewportHeight = window.innerHeight;
    projectImages.forEach((image) => {
      const { top, bottom, height } = image.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(bottom, viewportHeight) - Math.max(top, 0));
      const visibleRatio = height ? visibleHeight / height : 0;
      image.style.setProperty('--scroll-scale', 1 + visibleRatio * 0.049);
    });

    if (portrait) {
      const scrollProgress = Math.min(1, Math.max(0, window.scrollY / 300));
      portrait.style.setProperty('--portrait-scale', 1 - scrollProgress * 0.2);
    }
  }

  function scheduleImageUpdate() {
    if (motion.matches && animationFrame === null) {
      animationFrame = window.requestAnimationFrame(updateImageScales);
    }
  }

  window.addEventListener('scroll', scheduleImageUpdate, { passive: true });
  window.addEventListener('resize', scheduleImageUpdate);
  window.addEventListener('pageshow', scheduleImageUpdate);
  motion.addEventListener('change', scheduleImageUpdate);
  scheduleImageUpdate();
}

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = new FormData(contactForm);
    const lines = [
      fields.get('message').trim(),
      '',
      fields.get('name').trim(),
      fields.get('email').trim(),
    ];
    if (fields.has('subscribe')) {
      lines.push('', "I would like to hear what you're up to.");
    }

    const subject = encodeURIComponent('Portfolio enquiry');
    const body = encodeURIComponent(lines.join('\r\n'));
    window.location.href = `mailto:${contactForm.dataset.recipient}?subject=${subject}&body=${body}`;
  });

  contactForm.hidden = false;
}
