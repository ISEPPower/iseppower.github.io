import type { Locale } from '../utils/i18n';

/** The challenge the team is working on now. Challenge 1 was delivered on 25 October 2026. */
export const currentChallenge = 2;

/** Challenge 1, finished: what was done at each stage, how it ended and what could follow. */
export const advisorCopy = {
  en: {
    delivery: 'The two final reports were delivered on 25 October. We presented the work on 26 October and took part in the Pitch / Demo Day on 28 October.',
    next: 'Possible next steps: real hourly prices (PVPC), several programmes per appliance and coordination across an energy community.',
    stages: [
      ['Problem & scope', 'Case study defined: one CoSSMic household with rooftop PV, three flexible appliances and a SHIFTING Demand Response event, over 48 hours in 15-minute steps.'],
      ['Knowledge acquisition', 'Challenge material, course material, literature and two sessions with Prof. João Soares, which added the grid’s Demand Response request to the rules.'],
      ['Decision rules', '14 assessment rules and 9 decision rules in three priority levels: appliance constraints, the grid’s request, household savings.'],
      ['Advisory prototype', 'Drools and Prolog behind a live web app, with How and Why-not explanations for every START_NOW / DEFER decision.'],
      ['Evaluation', 'Eight reference scenarios, nine Demand Response scenarios, an exhaustive Drools–Prolog test of 6,912 combinations and documented limitations.'],
    ],
  },
  pt: {
    delivery: 'Os dois relatórios finais foram entregues a 25 de outubro. Apresentámos o trabalho a 26 de outubro e participámos no Pitch / Demo Day a 28 de outubro.',
    next: 'Próximos passos possíveis: preços horários reais (PVPC), vários programas por equipamento e coordenação numa comunidade de energia.',
    stages: [
      ['Problema e âmbito', 'Caso de estudo definido: uma habitação CoSSMic com FV no telhado, três equipamentos flexíveis e um evento de Demand Response do tipo SHIFTING, em 48 horas com passos de 15 minutos.'],
      ['Aquisição de conhecimento', 'Material do desafio, material das aulas, literatura e duas sessões com o Prof. João Soares, que acrescentaram o pedido de Demand Response da rede às regras.'],
      ['Regras de decisão', '14 regras de avaliação e 9 regras de decisão em três níveis de prioridade: restrições dos equipamentos, pedido da rede, poupança da casa.'],
      ['Protótipo de aconselhamento', 'Drools e Prolog por trás de uma aplicação web online, com explicações Como e Porque não para cada decisão START_NOW / DEFER.'],
      ['Avaliação', 'Oito cenários de referência, nove cenários de Demand Response, um teste exaustivo Drools–Prolog com 6 912 combinações e limitações documentadas.'],
    ],
  },
} satisfies Record<Locale, { delivery: string; next: string; stages: string[][] }>;
