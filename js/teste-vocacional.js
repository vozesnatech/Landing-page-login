// Teste vocacional "Diagnóstico Vozes do Futuro".
// No resultado, o botão leva a aluna para a plataforma Vozes Talent com as duas áreas no endereço:
//   https://vozestalent.visionnaire.io/resultado-do-teste?area=dados&area2=backend
// A plataforma confere as áreas e grava o resultado na conta dela (depois do cadastro ou do login).
(function () {
  "use strict";

  // Endereço da plataforma Vozes Talent (homologação). Troque aqui quando ela for para produção.
  // Com a landing aberta na própria máquina (localhost), aponta para a plataforma rodando local.
  var APP_URL = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
    ? "http://localhost:3000"
    : "https://vozestalent.visionnaire.io";

  // As chaves são os códigos das áreas na plataforma (tabela "areas"). Mudou aqui, muda lá também.
  var AREAS = {
    frontend: {
      nome: "UX & Front-end",
      desc: "Você se importa com quem usa a tecnologia. UX/UI Design e Front-end unem criatividade e código para construir experiências bonitas, acessíveis e fáceis de usar.",
      roles: "UX/UI Designer, Desenvolvedora Front-end, Product Designer",
      step: "Comece por HTML, CSS e fundamentos de design de interfaces."
    },
    backend: {
      nome: "Desenvolvimento & Back-end",
      desc: "Você curte lógica e ver as coisas funcionando por baixo dos panos. O Back-end constrói as regras, APIs e sistemas que sustentam aplicações inteiras.",
      roles: "Desenvolvedora Back-end, Engenheira de Software, Full-stack",
      step: "Comece por lógica de programação e uma linguagem como Python ou JavaScript."
    },
    dados: {
      nome: "Dados & Inteligência Artificial",
      desc: "Você gosta de analisar, encontrar padrões e transformar informação em decisão. É o mundo de Data Science, Analytics e IA, um dos que mais crescem na tecnologia.",
      roles: "Analista de Dados, Cientista de Dados, Engenheira de IA",
      step: "Comece por análise de dados com planilhas, SQL e Python."
    },
    ciberseguranca: {
      nome: "Segurança da Informação",
      desc: "Você pensa em como as coisas podem falhar e em como proteger pessoas e sistemas. É a área de Cybersecurity, cada vez mais essencial e valorizada.",
      roles: "Analista de Segurança, Pentester, Analista SOC",
      step: "Comece por redes, fundamentos de segurança e boas práticas."
    },
    produto: {
      nome: "Produto & Gestão Ágil",
      desc: "Você conecta pessoas, negócio e tecnologia. Gosta de organizar, priorizar e entender o que faz sentido construir. É o coração das decisões de um time de produto.",
      roles: "Product Owner, Product Manager, Scrum Master, Analista de Negócios",
      step: "Comece por fundamentos de produto e metodologias ágeis (Scrum e Kanban)."
    }
  };
  // Ordem de desempate: em caso de empate, vence a área que aparece primeiro.
  var ORDEM = ["frontend", "backend", "dados", "ciberseguranca", "produto"];

  var PERGUNTAS = [
    { q: "Num trabalho em grupo, o papel que você assume naturalmente é:", o: [
      ["Cuidar da aparência e da experiência de quem vai usar", "frontend"],
      ["Resolver a parte mais difícil da lógica", "backend"],
      ["Organizar as informações e conferir se os números batem", "dados"],
      ["Alinhar o time e manter todo mundo no mesmo ritmo", "produto"]] },
    { q: "O tipo de desafio que mais te empolga:", o: [
      ["Transformar uma ideia em algo bonito e fácil de usar", "frontend"],
      ["Descobrir por que algo não funciona e consertar", "backend"],
      ["Encontrar um padrão escondido dentro de muitos dados", "dados"],
      ["Proteger sistemas e informações de ataques", "ciberseguranca"]] },
    { q: "Uma manchete que faria você parar para ler:", o: [
      ["Como o design de um app conquistou milhões de pessoas", "frontend"],
      ["O que os dados revelam sobre o comportamento das pessoas", "dados"],
      ["Como uma empresa foi hackeada (e como se proteger)", "ciberseguranca"],
      ["Os bastidores de como um produto digital foi construído", "produto"]] },
    { q: "Do que você mais gosta no dia a dia:", o: [
      ["Trabalhar com cores, layout e protótipos", "frontend"],
      ["Escrever a lógica que faz tudo funcionar", "backend"],
      ["Investigar falhas e pensar em cenários de risco", "ciberseguranca"],
      ["Conversar com pessoas e priorizar o que construir", "produto"]] },
    { q: "Numa equipe de tecnologia, você se imagina:", o: [
      ["Programando as regras por trás das telas", "backend"],
      ["Analisando dados para orientar decisões", "dados"],
      ["Cuidando da segurança e respondendo a incidentes", "ciberseguranca"],
      ["Definindo o roadmap e as prioridades do produto", "produto"]] },
    { q: "O elogio que você mais gostaria de ouvir:", o: [
      ["Ficou lindo e super fácil de usar!", "frontend"],
      ["Que solução inteligente para esse problema!", "backend"],
      ["Sua análise mudou a decisão do time!", "dados"],
      ["Você deixou o projeto muito mais organizado!", "produto"]] },
    { q: "Seu jeito preferido de resolver um problema:", o: [
      ["Desenhando e prototipando de forma visual", "frontend"],
      ["Testando hipóteses passo a passo até funcionar", "backend"],
      ["Com planilhas, gráficos e estatística", "dados"],
      ["Mapeando riscos e pontos de vulnerabilidade", "ciberseguranca"]] },
    { q: "Seu maior objetivo ao entrar na tecnologia:", o: [
      ["Criar produtos que as pessoas amem usar", "frontend"],
      ["Tomar decisões guiadas por dados e IA", "dados"],
      ["Proteger pessoas e informações no mundo digital", "ciberseguranca"],
      ["Liderar projetos e conectar tecnologia a negócio", "produto"]] }
  ];
  var LETRAS = ["A", "B", "C", "D"];

  function $(id) { return document.getElementById(id); }
  var intro = $("quizIntro"), play = $("quizPlay"), result = $("quizResult");
  var respostas = [];

  function mostrar(etapa) {
    [intro, play, result].forEach(function (el) { el.hidden = el !== etapa; });
  }

  function irParaOTeste() {
    $("teste").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPergunta(i) {
    var item = PERGUNTAS[i];
    $("quizCount").textContent = "Pergunta " + (i + 1) + " de " + PERGUNTAS.length;
    $("quizBar").style.width = (i / PERGUNTAS.length) * 100 + "%";
    $("quizQuestion").textContent = item.q;
    $("quizBack").hidden = i === 0;
    var opcoes = $("quizOptions");
    opcoes.innerHTML = "";
    item.o.forEach(function (par, idx) {
      var botao = document.createElement("button");
      botao.type = "button";
      botao.className = "option" + (respostas[i] === par[1] ? " selected" : "");
      var letra = document.createElement("span");
      letra.className = "key";
      letra.textContent = LETRAS[idx];
      var texto = document.createElement("span");
      texto.textContent = par[0];
      botao.appendChild(letra);
      botao.appendChild(texto);
      botao.addEventListener("click", function () {
        respostas[i] = par[1];
        respostas.length = i + 1;
        if (i + 1 < PERGUNTAS.length) renderPergunta(i + 1);
        else mostrarResultado();
      });
      opcoes.appendChild(botao);
    });
    $("quizBack").onclick = function () { renderPergunta(i - 1); };
    var primeira = opcoes.querySelector("button");
    if (primeira && i > 0) primeira.focus({ preventScroll: true });
  }

  function mostrarResultado() {
    var pontos = {};
    ORDEM.forEach(function (k) { pontos[k] = 0; });
    respostas.forEach(function (a) { if (a) pontos[a] += 1; });
    var ranking = ORDEM.slice().sort(function (a, b) { return pontos[b] - pontos[a]; });
    var total = respostas.length || 1;
    var pct = function (k) { return Math.round((pontos[k] / total) * 100); };
    var area = ranking[0], area2 = ranking[1], info = AREAS[area];

    $("resultName").textContent = info.nome;
    $("resultMatch").textContent = pct(area) + "% de afinidade com o seu perfil";
    $("resultDesc").textContent = info.desc;
    $("resultRoles").textContent = info.roles;
    $("resultStep").textContent = info.step;
    $("resultCta").href = APP_URL + "/resultado-do-teste?area=" + encodeURIComponent(area) + "&area2=" + encodeURIComponent(area2);

    var barras = $("resultBars");
    barras.innerHTML = "";
    ranking.forEach(function (k) {
      var linha = document.createElement("div");
      var rotulo = document.createElement("div");
      rotulo.className = "l";
      var nome = document.createElement("span");
      nome.textContent = AREAS[k].nome;
      var valor = document.createElement("span");
      valor.textContent = pct(k) + "%";
      rotulo.appendChild(nome);
      rotulo.appendChild(valor);
      var trilho = document.createElement("div");
      trilho.className = "track";
      var preenchido = document.createElement("i");
      preenchido.style.width = "0";
      trilho.appendChild(preenchido);
      linha.appendChild(rotulo);
      linha.appendChild(trilho);
      barras.appendChild(linha);
      requestAnimationFrame(function () { preenchido.style.width = pct(k) + "%"; });
    });

    mostrar(result);
    irParaOTeste();
  }

  $("quizStart").addEventListener("click", function () { respostas = []; mostrar(play); renderPergunta(0); });
  $("quizRestart").addEventListener("click", function () { respostas = []; mostrar(intro); irParaOTeste(); });

  // Links para a plataforma (login, termos, privacidade) seguem o APP_URL.
  document.querySelectorAll("[data-app-link]").forEach(function (link) {
    link.href = APP_URL + link.getAttribute("data-app-link");
  });
  $("year").textContent = new Date().getFullYear();
})();
