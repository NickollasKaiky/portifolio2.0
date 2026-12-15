 const html = document.documentElement;
  const botao = document.getElementById('btn-tema');

  function aplicarTema(tema) {
    html.setAttribute('data-bs-theme', tema);

    if (tema === 'dark') {
      botao.classList.remove('bi-moon-fill')
      botao.classList.add('bi-sun-fill')
    } else {
      botao.classList.remove('bi-sun-fill')
      botao.classList.add('bi-moon-fill')
    }

    localStorage.setItem('tema', tema);
  }

  const temaSalvo = localStorage.getItem('tema');
    aplicarTema(temaSalvo);

  botao.addEventListener('click', () => {
    const temaAtual = html.getAttribute('data-bs-theme');

    if (temaAtual == 'dark') {
      aplicarTema('light');
    } else {
      aplicarTema('dark');
    }
  });
