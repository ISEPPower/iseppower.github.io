import { getCollection, type CollectionEntry } from 'astro:content';
import { localizedPath } from './i18n';
import type { LanguageLink } from './i18n';
export { languageTag } from './i18n';
export type { LanguageLink } from './i18n';

export type BlogLocale = 'en' | 'pt';

export const blogText = {
  en: {
    title: 'Blog',
    description: 'The ISEPower blog: weekly reports on the challenges we build in the Master’s in Artificial Intelligence at ISEP.',
    all: 'All posts', updated: 'Updated', by: 'By', week: 'Week', contents: 'On this page', contributions: 'Who did what',
    previous: 'Previous', next: 'Next', empty: 'No posts have been published in English yet.',
  },
  pt: {
    title: 'Blog',
    description: 'O blog da ISEPower: relatórios semanais sobre os desafios que desenvolvemos no Mestrado em Inteligência Artificial do ISEP.',
    all: 'Todas as publicações', updated: 'Atualizado em', by: 'Por', week: 'Semana', contents: 'Nesta página', contributions: 'Quem fez o quê',
    previous: 'Anterior', next: 'Seguinte', empty: 'Ainda não existem publicações em português.',
  },
} as const;

const portugueseCategories: Record<CollectionEntry<'blog'>['data']['category'], string> = {
  'Project Updates': 'Atualizações do Projeto',
  'Knowledge Acquisition': 'Aquisição de Conhecimento',
  'Knowledge Representation': 'Representação do Conhecimento',
  Prototype: 'Protótipo', Research: 'Investigação', Results: 'Resultados',
};

export function categoryLabel(category: CollectionEntry<'blog'>['data']['category'], locale: BlogLocale) {
  return locale === 'pt' ? portugueseCategories[category] : category;
}

export function blogIndexPath(locale: BlogLocale): string {
  return localizedPath(locale, 'blog/');
}

export function postSlug(post: CollectionEntry<'blog'>): string {
  return post.id.replace(/^(en|pt)\//, '');
}

export function blogPostPath(post: CollectionEntry<'blog'>): string {
  return blogIndexPath(post.data.lang) + postSlug(post) + '/';
}

/** The title without its "Week 6:" prefix, for lists that already show the week. */
export function shortTitle(post: CollectionEntry<'blog'>): string {
  const title = post.data.title.replace(/^(Week|Semana)\s+\d+\s*:\s*/i, '');
  return title.charAt(0).toUpperCase() + title.slice(1);
}

/** Fail early on ambiguous translation pairs instead of linking to the wrong article. */
export async function getBlogPosts() {
  const posts = await getCollection('blog');
  const translations = new Set<string>();
  for (const post of posts) {
    const key = `${post.data.lang}:${post.data.translationKey}`;
    if (translations.has(key)) throw new Error(`Duplicate blog translation: ${key}`);
    translations.add(key);
  }
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function translationLinks(post: CollectionEntry<'blog'>, posts: CollectionEntry<'blog'>[]): LanguageLink[] {
  return posts.filter(candidate => candidate.data.translationKey === post.data.translationKey)
    .map(candidate => ({ locale: candidate.data.lang, href: blogPostPath(candidate) }));
}
