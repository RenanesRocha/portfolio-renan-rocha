/* ============================================================
   JavaScript do meu portfolio - Renan Rocha
   1. Trocar entre tema claro e escuro (e lembrar a escolha)
   2. Menu que abre e fecha no celular
   3. Destacar o link da secao que estou vendo
   4. Validar o formulario e simular o envio (modal)
   5. Fazer as secoes aparecerem conforme rolo a pagina
   6. Colocar o ano atual no rodape sozinho
   ============================================================ */

// so rodo o script depois que o HTML carregou todo
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. TEMA CLARO / ESCURO ---------- */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  // se eu ja tinha escolhido um tema antes, recupero ele
  const temaSalvo = localStorage.getItem('tema');
  if (temaSalvo) {
    html.setAttribute('data-theme', temaSalvo);
  }

  // a cada clique troco o tema e salvo pra lembrar na proxima visita
  themeToggle.addEventListener('click', function () {
    const atual = html.getAttribute('data-theme');
    const novo = atual === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', novo);
    localStorage.setItem('tema', novo);
  });


  /* ---------- 2. MENU DO CELULAR ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  // abre e fecha o menu quando clico no botao
  navToggle.addEventListener('click', function () {
    const aberto = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', aberto);
  });

  // fecho o menu sozinho quando clico em algum link
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });


  /* ---------- 3. DESTACAR O LINK DA SECAO ATUAL ---------- */
  const secoes = document.querySelectorAll('main section, #topo');
  const links = document.querySelectorAll('.nav-link');

  // conforme rolo, vejo qual secao esta na tela
  window.addEventListener('scroll', function () {
    let atual = '';
    secoes.forEach(function (secao) {
      if (window.scrollY >= secao.offsetTop - 120) {
        atual = secao.getAttribute('id');
      }
    });
    // e marco o link daquela secao como ativo
    links.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + atual) {
        link.classList.add('active');
      }
    });
  });


  /* ---------- 4. VALIDACAO DO FORMULARIO ---------- */
  const form = document.getElementById('contactForm');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');

  // regra pra conferir se o e-mail tem cara de e-mail mesmo
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // mostra a mensagem de erro embaixo do campo
  function mostrarErro(campo, idErro, mensagem) {
    document.getElementById(idErro).textContent = mensagem;
    campo.classList.add('invalid');
  }

  // limpa o erro do campo
  function limparErro(campo, idErro) {
    document.getElementById(idErro).textContent = '';
    campo.classList.remove('invalid');
  }

  form.addEventListener('submit', function (evento) {
    evento.preventDefault(); // simulação de envio

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');
    let valido = true;

    // confiro o nome
    if (nome.value.trim() === '') {
      mostrarErro(nome, 'erroNome', 'Por favor, informe seu nome.');
      valido = false;
    } else {
      limparErro(nome, 'erroNome');
    }

    // confiro o e-mail: se ta preenchido e se o formato ta certo
    if (email.value.trim() === '') {
      mostrarErro(email, 'erroEmail', 'Por favor, informe seu e-mail.');
      valido = false;
    } else if (!regexEmail.test(email.value.trim())) {
      mostrarErro(email, 'erroEmail', 'Digite um e-mail válido (ex: voce@exemplo.com).');
      valido = false;
    } else {
      limparErro(email, 'erroEmail');
    }

    // confiro a mensagem
    if (mensagem.value.trim() === '') {
      mostrarErro(mensagem, 'erroMensagem', 'Escreva uma mensagem.');
      valido = false;
    } else {
      limparErro(mensagem, 'erroMensagem');
    }

    // se passou em tudo, limpo o form e mostro o modal de sucesso
    if (valido) {
      form.reset();
      modalOverlay.hidden = false;
    }
  });

  // fecho o modal no botao
  modalClose.addEventListener('click', function () {
    modalOverlay.hidden = true;
  });
  // ou fecho clicando fora dele
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) modalOverlay.hidden = true;
  });


  /* ---------- 5. SECOES APARECENDO NO SCROLL ---------- */
  const alvos = document.querySelectorAll('.section .container');
  alvos.forEach(function (el) { el.classList.add('reveal'); });

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  alvos.forEach(function (el) { observador.observe(el); });


  /* ---------- 6. ANO DO RODAPE ---------- */
  document.getElementById('ano').textContent = new Date().getFullYear();

});
