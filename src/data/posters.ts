import type { ImageMetadata } from 'astro';
import week4Full from '../assets/film/week-4-full.jpg';
import week4Short from '../assets/film/week-4-short.jpg';
import week6 from '../assets/film/week-6-final-demo.jpg';
import forecaster from '../assets/film/forecaster-fan.jpg';

/** Still shown before a video plays, by its path in public/. */
export const posters: Record<string, ImageMetadata> = {
  'videos/week-4/week-4-full.mp4': week4Full,
  'videos/week-4/week-4-short.mp4': week4Short,
  'videos/week-6/final-demo.mp4': week6,
  'videos/challenge-2/forecaster-1080p.mp4': forecaster,
};
