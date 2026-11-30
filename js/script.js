const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const form = document.querySelector('#form-contato');
const feedback = document.querySelector('#mensagem-retorno');
const progress = document.querySelector('.scroll-progress');
const year = document.querySelector('#ano-atual');

if (year) year.textContent = new Date().getFullYear();

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    menu.classList.toggle('is-open', !expanded);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    }
  });
}

function updateScrollProgress() {
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = percent + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

if (form && feedback) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = '';
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const nome = String(data.get('nome')).trim();
    const email = String(data.get('email')).trim();
    const assunto = String(data.get('assunto')).trim();
    const mensagem = String(data.get('mensagem')).trim();

    if (nome.length < 2 || mensagem.length < 10) {
      feedback.textContent = 'Confira os campos: nome e mensagem precisam ter mais caracteres.';
      feedback.style.color = '#fca5a5';
      return;
    }

    const corpo = [
      'Nome: ' + nome,
      'E-mail para resposta: ' + email,
      '',
      mensagem
    ].join('\n');
    const mailto = 'mailto:?subject=' + encodeURIComponent('[Portfólio] ' + assunto) +
      '&body=' + encodeURIComponent(corpo);

    feedback.textContent = 'Abrindo seu aplicativo de e-mail com a mensagem preenchida. Revise e escolha o destinatário antes de enviar.';
    feedback.style.color = '#5eead4';
    window.location.href = mailto;
  });
}
