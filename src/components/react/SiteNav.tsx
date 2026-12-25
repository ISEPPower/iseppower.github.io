import { Dialog } from '@base-ui/react/dialog';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import styles from './SiteNav.module.css';

export interface NavChallenge { href: string; label: string; name: string; image: string; current: boolean; }
interface Props {
  labels: { nav: string; blog: string; challenges: string; team: string; menu: string; close: string; github: string };
  links: { blog: string; team: string; github: string };
  current: 'blog' | 'challenges' | 'team' | null;
  challenges: NavChallenge[];
  language: { href: string; label: string; short: string; tag: string } | null;
}

const page = (active: boolean) => (active ? 'page' : undefined);

export default function SiteNav({ labels, links, current, challenges, language }: Props) {
  return (
    <div className={styles.nav}>
      <NavigationMenu.Root className={styles.desktop} aria-label={labels.nav}>
        <NavigationMenu.List className={styles.list}>
          <NavigationMenu.Item>
            <NavigationMenu.Link className={styles.link} href={links.blog} aria-current={page(current === 'blog')}>{labels.blog}</NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger className={styles.link} data-current={current === 'challenges' || undefined}>
              {labels.challenges}
              <NavigationMenu.Icon className={styles.chevron}><Chevron /></NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className={styles.content}>
              <ul className={styles.challenges}>
                {challenges.map(item => (
                  <li key={item.href}>
                    <NavigationMenu.Link className={styles.challenge} href={item.href} aria-current={page(item.current)}>
                      <img src={item.image} alt="" width={264} height={149} />
                      <span>{item.label}</span>
                      <strong>{item.name}</strong>
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link className={styles.link} href={links.team} aria-current={page(current === 'team')}>{labels.team}</NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner className={styles.positioner} sideOffset={12} align="center" collisionPadding={20}>
            <NavigationMenu.Popup className={styles.popup}><NavigationMenu.Viewport className={styles.viewport} /></NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>

      {language && <a className={styles.link} href={language.href} hrefLang={language.tag} lang={language.tag} aria-label={language.label} title={language.label}>{language.short}</a>}
      <a className={`${styles.icon} ${styles.github}`} href={links.github} aria-label={labels.github} title="GitHub"><GitHub /></a>

      <Dialog.Root>
        <Dialog.Trigger className={`${styles.icon} ${styles.menuButton}`} aria-label={labels.menu}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 7h18M2 15h18" /></svg>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup className={styles.sheet}>
            <div className={styles.sheetHead}>
              <Dialog.Title className={styles.sheetTitle}>{labels.menu}</Dialog.Title>
              <Dialog.Close className={styles.icon} aria-label={labels.close}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 14 14M18 4 4 18" /></svg>
              </Dialog.Close>
            </div>
            <nav aria-label={labels.nav}>
              <a href={links.blog} aria-current={page(current === 'blog')}>{labels.blog}</a>
              {challenges.map(item => <a key={item.href} href={item.href} aria-current={page(item.current)}>{item.name}</a>)}
              <a href={links.team} aria-current={page(current === 'team')}>{labels.team}</a>
              <a href={links.github}>GitHub</a>
            </nav>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

const Chevron = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>;
const GitHub = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1 1.71 1.7 3.29.77.1-.72.39-1.21.71-1.49-2.5-.28-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15A10.7 10.7 0 0 1 12 6.01c.95 0 1.9.13 2.79.38 2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.31-2.63 5.26-5.14 5.54.4.35.76 1.03.76 2.08v3.23c0 .3.21.65.78.54A11.2 11.2 0 0 0 12 .8Z" /></svg>;
