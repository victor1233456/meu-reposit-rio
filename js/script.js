const formulario = document.querySelector('#form-contato');
const mensagemRetorno = document.getElementById('mensagem-retorno');
const anoAtual = document.getElementById('ano-atual');

anoAtual.textContent = new Date().getFullYear();

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const nome = formulario.querySelector('#nome').value.trim();
  const email = formulario.querySelector('#email').value.trim();
  const mensagem = formulario.querySelector('#mensagem').value.trim();
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nome || !email || !mensagem) {
    mensagemRetorno.textContent = 'Por favor, preencha seu nome, e-mail e mensagem.';
    mensagemRetorno.style.color = '#dc2626';
    return;
  }
  if (!formatoEmail.test(email)) {
    mensagemRetorno.textContent = 'Digite um endereço de e-mail válido.';
    mensagemRetorno.style.color = '#dc2626';
    return;
  }
  mensagemRetorno.textContent = `Obrigado pelo contato, ${nome}! Sua mensagem foi registrada com sucesso.`;
  mensagemRetorno.style.color = '#16a34a';
  formulario.reset();
});