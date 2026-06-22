  /* --- Hamburger menu --- */
  const hamBtn = document.getElementById('hamBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  hamBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamBtn.classList.toggle('open', isOpen);
    hamBtn.setAttribute('aria-expanded', isOpen);
  });
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamBtn.classList.remove('open');
      hamBtn.setAttribute('aria-expanded', false);
    });
  });

  /* --- Scroll reveal --- */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  /* --- Header shadow on scroll --- */
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.style.boxShadow = window.scrollY > 10
      ? '0 4px 30px rgba(0,0,0,.4)'
      : 'none';
  });

  /* --- WhatsApp form submit --- */
  document.getElementById('sendBtn').addEventListener('click', () => {
    const nome    = document.getElementById('nome').value.trim();
    const tel     = document.getElementById('tel').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const servico = document.getElementById('servico').value;
    const msg     = document.getElementById('msg').value.trim();

    if (!nome || !tel) {
      alert('Por favor, preencha ao menos seu nome e telefone.');
      return;
    }

    let text = `Olá! Vim pelo site e gostaria de solicitar um orçamento.\n\n`;
    text += `*Nome:* ${nome}\n`;
    text += `*Telefone:* ${tel}\n`;
    if (empresa) text += `*Empresa:* ${empresa}\n`;
    if (servico) text += `*Serviço:* ${servico}\n`;
    if (msg)     text += `*Mensagem:* ${msg}\n`;
    text += `\n_Mensagem enviada pelo site._`;

    const url = `https://wa.me/5579988552238?text=${encodeURIComponent(text)}&utm_source=site`;
    window.open(url, '_blank', 'noopener');
  });

  /* --- Smooth active nav highlight --- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav.main-nav a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current
        ? 'var(--text-main)' : '';
    });
  });