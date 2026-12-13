# Calendário de Estudos

Calendário local para acompanhar um desafio de estudos. Você define um objetivo e uma quantidade de dias, marca cada dia em que cumpriu o que planejou e acompanha o progresso em uma barra.

Tudo roda no navegador, sem servidor e sem instalar nada. Os dados ficam salvos no próprio computador.

## Funcionalidades

- Desafio com objetivo e total de dias (por exemplo, 120), definido uma única vez
- Contador `x/y` de dias cumpridos e barra de progresso com a porcentagem concluída
- Calendário mensal com navegação entre os meses
- Dois cliques em um dia para marcar ou desmarcar como cumprido
- Painel do dia com a data e uma lista de objetivos própria de cada dia
- Dados salvos no navegador: o progresso continua depois de fechar a página ou desligar o computador

## Como usar

1. Abra o arquivo `index.html` no navegador (clique duas vezes nele).
2. Escreva o objetivo, o número de dias e clique em **Começar desafio**.
3. Clique em um dia para abrir o painel com os objetivos daquele dia.
4. Dê dois cliques em um dia para marcá-lo como cumprido (verde). Dois cliques de novo desmarcam.

## Regras

- O objetivo e o total de dias não podem ser alterados depois de confirmados.
- Dias que ainda não chegaram não podem ser marcados.
- Os dados ficam no `localStorage` do navegador. Abrir o calendário em outro navegador, ou limpar os dados do site, começa tudo do zero.

## Recomeçar do zero

Abra o Console do navegador (`F12`), execute o comando abaixo e recarregue a página:

```js
localStorage.removeItem("calendario-estudos")
```

## Como os dados são guardados

Tudo fica em um único objeto, salvo como texto no `localStorage`. Cada dia é identificado por uma chave no formato `AAAA-MM-DD`.

```json
{
  "desafio": { "objetivo": "Estudar programação todos os dias", "dias": 120 },
  "diasMarcados": { "2026-12-10": true },
  "objetivosPorDia": { "2026-12-10": ["Estudar 5 horas", "Praticar JS e TS"] }
}
```

A tela é sempre desenhada a partir desse estado: quando algo muda, o estado é atualizado, salvo e a tela é redesenhada.

## Tecnologias

- HTML
- CSS (layout com flexbox e grid)
- JavaScript puro, sem bibliotecas
- `localStorage` para guardar os dados

## Estrutura do projeto

```
calendario-estudos/
├── index.html   # estrutura da página
├── style.css    # aparência
├── script.js    # lógica e dados
└── README.md
```

## Como foi construído

O projeto foi feito em etapas, cada uma terminando em um commit:

1. Estrutura do projeto e Git
2. Esqueleto do HTML
3. Estilo (CSS), a partir de um design feito no Figma
4. Desenho do mês com JavaScript
5. Navegação entre os meses
6. Persistência com `localStorage`
7. Definição do desafio e troca de tela
8. Painel do dia
9. Objetivos por dia e botão de fechar o painel
10. Marcar e desmarcar dias com dois cliques
11. Contador e barra de progresso