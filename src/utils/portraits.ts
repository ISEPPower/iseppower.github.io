import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { team, type TeamMember } from '../data/team';
import { portugueseTeam } from '../data/team-pt';
import type { Locale } from './i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.{jpg,png,webp}', { eager: true });

export const teamIn = (locale: Locale) => (locale === 'pt' ? portugueseTeam : team);
export const initials = (name: string) => name.split(' ').filter((_, index, parts) => index === 0 || index === parts.length - 1).map(part => part[0]).join('');

/** URL of a member's photo at the given width, or undefined when there is none yet. */
export async function portrait(member: TeamMember, width: number): Promise<string | undefined> {
  if (!member.image) return undefined;
  const file = files[`../assets/team/${member.image}`];
  if (!file) throw new Error(`Missing team photo: ${member.image}`);
  return (await getImage({ src: file.default, width: Math.min(width, file.default.width), format: 'webp', quality: 82 })).src;
}
