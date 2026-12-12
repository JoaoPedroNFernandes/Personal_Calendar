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

const CHAVE_STORAGE = "calendario-estudos";

function estadoInicial() {
  return {
    desafio: null,
    diasMarcados: {},
  };
}

function carregarEstado() {
  const texto = localStorage.getItem(CHAVE_STORAGE);
  if (texto === null) {
    return estadoInicial();
  }
  return JSON.parse(texto);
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

    const ehHoje =
      dia === hoje.getDate() &&
      mes === hoje.getMonth() &&
      ano === hoje.getFullYear();
    if (ehHoje) {
      quadradinho.classList.add("hoje");
    }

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

atualizarTela();
