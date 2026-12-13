const NOMES_MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const tituloMes = document.getElementById("titulo-mes");
const gradeDias = document.getElementById("grade-dias");

const hoje = new Date();
let diaSelecionado = null;

const CHAVE_STORAGE = "calendario-estudos";

function estadoInicial() {
  return {
    desafio: null,
    diasMarcados: {},
    objetivosPorDia: {},
  };
}

function carregarEstado() {
  const texto = localStorage.getItem(CHAVE_STORAGE);
  if (texto === null) {
    return estadoInicial();
  }
  const salvo = JSON.parse(texto);
  if (salvo.objetivosPorDia === undefined) {
    salvo.objetivosPorDia = {};
  }
  delete salvo.objetivos;

  for (const lista of Object.values(salvo.objetivosPorDia)) {
    for (let i = 0; i < lista.length; i++) {
      if (typeof lista[i] === "string") {
        lista[i] = { texto: lista[i], concluido: false };
      }
    }
  }

  return salvo;
}

function salvarEstado() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado));
}

const estado = carregarEstado();

function desenharMes(ano, mes) {
  tituloMes.textContent = NOMES_MESES[mes] + " " + ano;
  gradeDias.innerHTML = "";

  const diaDaSemanaDoPrimeiro = new Date(ano, mes, 1).getDay(); //pegando o dia correspondente da semana
  const totalDeDias = new Date(ano, mes + 1, 0).getDate();
  //retorna ex:  31 de dezembro de 2026 por que é como se pegasse o dia anterior ao primeiro dia do proximo mes (por isso o + 1 em mes)
  //o getDate() retorna o dia, no caso, 31

  for (let i = 0; i < diaDaSemanaDoPrimeiro; i++) {
    const vazio = document.createElement("div");
    vazio.classList.add("dia", "vazio");
    //classList adiciona a classe "dia" e a classe "vazio"
    gradeDias.appendChild(vazio);
  }

  for (let dia = 1; dia <= totalDeDias; dia++) {
    const quadradinho = document.createElement("div");
    quadradinho.classList.add("dia");
    quadradinho.textContent = dia;

    const chave = chaveDoDia(ano, mes, dia);

    const ehHoje =
      dia === hoje.getDate() &&
      mes === hoje.getMonth() &&
      ano === hoje.getFullYear();
    if (ehHoje) {
      quadradinho.classList.add("hoje");
    }

    if (estado.diasMarcados[chave] === true) {
      quadradinho.classList.add("feito");
    }

    if (chave === diaSelecionado) {
      quadradinho.classList.add("selecionado");
    }

    quadradinho.addEventListener("click", () => {
      selecionarDia(ano, mes, dia, quadradinho);
    });

    quadradinho.addEventListener("dblclick", () => {
      alternarDia(ano, mes, dia, quadradinho);
    });

    gradeDias.appendChild(quadradinho);
  }
}

const botaoMesPassado = document.getElementById("mes-anterior");
const botaoProximoMes = document.getElementById("proximo-mes");

let anoAtual = hoje.getFullYear();
let mesAtual = hoje.getMonth();

botaoMesPassado.addEventListener("click", () => {
  mesAtual--;

  if (mesAtual < 0) {
    mesAtual = 11;
    anoAtual--;
  }

  desenharMes(anoAtual, mesAtual);
});

botaoProximoMes.addEventListener("click", () => {
  mesAtual++;

  if (mesAtual > 11) {
    mesAtual = 0;
    anoAtual++;
  }

  desenharMes(anoAtual, mesAtual);
});

desenharMes(anoAtual, mesAtual);

const formularioInicio = document.getElementById("formulario-inicio");
const objetivoExibido = document.getElementById("objetivo-exibido");
const calendario = document.getElementById("calendario");
const diasMeta = document.getElementById("dias-meta");
const inputObjetivo = document.getElementById("input-objetivo");
const inputDias = document.getElementById("input-dias");
const botaoComecar = document.getElementById("botao-comecar");
const numeroMarcados = document.getElementById("dias-marcados");
const barraPreenchida = document.getElementById("barra-preenchida");
const textoBarra = document.getElementById("texto-barra");

function atualizarTela() {
  const temDesafio = estado.desafio !== null;

  formularioInicio.hidden = temDesafio;
  objetivoExibido.hidden = !temDesafio;
  //vai esconder ou mostrar aquela div do formulario de escolher o desafio e os dias
  calendario.classList.toggle("bloqueado", !temDesafio);
  //remove uma classe (primeiro parâmetro) de a condição (segundo parâmetro) for atendida

  if (temDesafio) {
    //se tiver o desafio ele coloca o valor de y de x/y
    objetivoExibido.textContent = estado.desafio.objetivo;
    diasMeta.textContent = estado.desafio.dias;
  } else {
    diasMeta.textContent = 0;
  }

  atualizarProgresso();
}

botaoComecar.addEventListener("click", () => {
  const objetivo = inputObjetivo.value.trim();
  const dias = Number(inputDias.value);

  if (objetivo === "") {
    alert("Escreva o seu objetivo.");
    return;
  }

  if (!Number.isInteger(dias) || dias < 1) {
    alert("Digite um número inteiro de dias, maior que zero.");
    return;
  }

  const confirmou = confirm(
    "Objetivo: " +
      objetivo +
      "\nDias: " +
      dias +
      "\n\nDepois de começar, isso não pode ser alterado. Tem certeza?",
  );
  if (!confirmou) {
    return;
  }

  estado.desafio = { objetivo: objetivo, dias: dias };
  salvarEstado();
  atualizarTela();
});

function chaveDoDia(ano, mes, dia) {
  const mesComZero = String(mes + 1).padStart(2, "0");
  const diaComZero = String(dia).padStart(2, "0");
  return ano + "-" + mesComZero + "-" + diaComZero;
}

atualizarTela();

const painelDia = document.getElementById("painel-dia");
const dataSelecionada = document.getElementById("data-selecionada");
const statusDia = document.getElementById("status-dia");
const listaObjetivos = document.getElementById("lista-objetivos");

function selecionarDia(ano, mes, dia, quadradinho) {
  diaSelecionado = chaveDoDia(ano, mes, dia);

  const anterior = gradeDias.querySelector(".selecionado");
  if (anterior !== null) {
    anterior.classList.remove("selecionado");
  }
  quadradinho.classList.add("selecionado");

  atualizarPainel();
}

function atualizarPainel() {
  if (diaSelecionado === null) {
    painelDia.hidden = true;
    return;
  }

  const partes = diaSelecionado.split("-");
  dataSelecionada.textContent = partes[2] + "/" + partes[1] + "/" + partes[0];

  const cumprido = estado.diasMarcados[diaSelecionado] === true;
  statusDia.textContent = cumprido ? "Dia cumprido" : "Não cumprido";
  statusDia.classList.toggle("pendente", !cumprido);

  desenharObjetivos();
  painelDia.hidden = false;
}

function desenharObjetivos() {
  listaObjetivos.innerHTML = "";

  let lista = estado.objetivosPorDia[diaSelecionado];
  if (lista === undefined) {
    lista = [];
  }

  for (let i = 0; i < lista.length; i++) {
    const objetivo = lista[i];

    const item = document.createElement("li");
    item.classList.toggle("concluido", objetivo.concluido);

    const texto = document.createElement("span");
    texto.textContent = objetivo.texto;

    const botaoConcluir = document.createElement("button");
    botaoConcluir.textContent = "✓";
    botaoConcluir.title = objetivo.concluido
      ? "Desmarcar como concluído"
      : "Marcar como concluído";
    botaoConcluir.classList.add("concluir-objetivo");
    botaoConcluir.addEventListener("click", () => {
      alternarObjetivo(i);
    });

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "×";
    botaoRemover.title = "Remover objetivo";
    botaoRemover.classList.add("remover-objetivo");
    botaoRemover.addEventListener("click", () => {
      removerObjetivo(i);
    });

    item.appendChild(texto);
    item.appendChild(botaoConcluir);
    item.appendChild(botaoRemover);
    listaObjetivos.appendChild(item);
  }
}

function removerObjetivo(indice) {
  estado.objetivosPorDia[diaSelecionado].splice(indice, 1);
  salvarEstado();
  desenharObjetivos();
}

function adicionarObjetivo() {
  const texto = inputNovoObjetivo.value.trim();
  if (texto === "") {
    return;
  }

  if (estado.objetivosPorDia[diaSelecionado] === undefined) {
    estado.objetivosPorDia[diaSelecionado] = [];
  }
  estado.objetivosPorDia[diaSelecionado].push({
    texto: texto,
    concluido: false,
  });

  salvarEstado();
  inputNovoObjetivo.value = "";
  desenharObjetivos();
}

const botaoFechar = document.getElementById("botao-fechar");

const inputNovoObjetivo = document.getElementById("input-novo-objetivo");
const botaoAdicionar = document.getElementById("botao-adicionar");

botaoAdicionar.addEventListener("click", adicionarObjetivo);

inputNovoObjetivo.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    adicionarObjetivo();
  }
});

botaoFechar.addEventListener("click", () => {
  diaSelecionado = null;

  const selecionado = gradeDias.querySelector(".selecionado");
  if (selecionado !== null) {
    selecionado.classList.remove("selecionado");
  }

  atualizarPainel();
});

function alternarDia(ano, mes, dia, quadradinho) {
  if (new Date(ano, mes, dia) > hoje) {
    alert("Esse dia ainda não chegou.");
    return;
  }

  const chave = chaveDoDia(ano, mes, dia);

  if (estado.diasMarcados[chave] === true) {
    delete estado.diasMarcados[chave];
  } else {
    estado.diasMarcados[chave] = true;
  }

  salvarEstado();
  atualizarProgresso();
  quadradinho.classList.toggle("feito", estado.diasMarcados[chave] === true);
  atualizarPainel();
}

function atualizarProgresso() {
  const total = Object.keys(estado.diasMarcados).length;
  numeroMarcados.textContent = total;

  let porcentagem = 0;
  if (estado.desafio !== null) {
    porcentagem = (total / estado.desafio.dias) * 100;
  }
  if (porcentagem > 100) {
    porcentagem = 100;
  }

  barraPreenchida.style.width = porcentagem + "%";
  textoBarra.textContent = Math.floor(porcentagem) + "% concluído";
}

function alternarObjetivo(indice) {
  const objetivo = estado.objetivosPorDia[diaSelecionado][indice];
  objetivo.concluido = !objetivo.concluido;
  salvarEstado();
  desenharObjetivos();
}
