import type { ImageMetadata } from 'astro';
import forecasterImage from '../assets/film/forecaster-fan.jpg';
import advisorImage from '../assets/advisor/simulation.webp';
import type { Locale } from '../utils/i18n';

/** Published challenges, newest first. Add an entry when a challenge has its own page. */
export interface Challenge { number: number; path: string; image: ImageMetadata; name: string; summary: Record<Locale, string>; }
export const challenges: Challenge[] = [
  {
    number: 2, path: 'challenges/2/', image: forecasterImage, name: 'Forecaster',
    summary: {
      en: 'Forecasts a home’s electricity use, solar production and car charging for the next day, then plans when its flexible appliances should run.',
      pt: 'Prevê o consumo de eletricidade, a produção solar e o carregamento do carro de uma casa para o dia seguinte e planeia quando devem funcionar os seus equipamentos flexíveis.',
    },
  },
  {
    number: 1, path: 'challenges/1/', image: advisorImage, name: 'Demand Response Advisor',
    summary: {
      en: 'Decides every 15 minutes whether each flexible appliance in a home should start now or wait, and explains why.',
      pt: 'Decide, a cada 15 minutos, se cada equipamento flexível de uma casa deve começar já ou esperar, e explica porquê.',
    },
  },
];
export const challengeLabel = (number: number, locale: Locale) => `${locale === 'pt' ? 'Desafio' : 'Challenge'} ${number}`;
