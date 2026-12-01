const menuButton = document.querySelector('.menu-button');
const navigation = document.getElementById('primary-nav');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
}

document.documentElement.classList.add('menu-ready');

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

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
