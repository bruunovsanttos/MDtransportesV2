(() => {
  document.documentElement.classList.add('js');

  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');

  function closeMenu() {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }

  menu.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width:821px)').addEventListener('change', closeMenu);

  const form = document.querySelector('#request-form');
  const companyFields = document.querySelector('#company-fields');
  const preview = document.querySelector('#request-preview');
  const whatsappLink = document.querySelector('#open-whatsapp');

  function resetPreview() {
    preview.hidden = true;
    whatsappLink.removeAttribute('href');
  }

  function syncProfile() {
    const enterprise = form.elements.profile.value === 'empresa';
    const transport = !enterprise || form.elements.intent.value === 'Solicitar proposta comercial';
    companyFields.hidden = !enterprise;
    companyFields.disabled = !enterprise;
    for (const name of ['origin', 'destination']) form.elements[name].required = transport;
    form.elements.quantity.required = enterprise && transport;
    resetPreview();
  }

  form.addEventListener('input', resetPreview);
  form.addEventListener('change', syncProfile);
  document.querySelectorAll('[data-profile]').forEach(link => {
    link.addEventListener('click', () => {
      form.elements.profile.value = link.dataset.profile;
      form.elements.intent.value = link.dataset.intent;
      form.elements.service.value = 'Transporte de frotas';
      syncProfile();
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const message = MDMessages.buildRequest(Object.fromEntries(new FormData(form)));
    document.querySelector('#message-text').textContent = message;
    whatsappLink.href = 'https://wa.me/5511957489229?text=' + encodeURIComponent(message);
    preview.hidden = false;
    preview.scrollIntoView({
      block: 'nearest',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  });
  syncProfile();
})();
