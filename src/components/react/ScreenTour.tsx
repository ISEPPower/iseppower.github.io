import { Tabs } from '@base-ui/react/tabs';
import styles from './ScreenTour.module.css';
import Zoom from './Zoom';

export interface Screen { id: string; label: string; text: string; alt: string; src: string; srcSet: string; full: string; width: number; height: number; }
interface Props { screens: Screen[]; labels: { list: string; open: string; close: string }; }

/** Screenshots of an app, one per tab. Each opens at full size. */
export default function ScreenTour({ screens, labels }: Props) {
  return (
    <Tabs.Root className={styles.root} defaultValue={screens[0].id}>
      <Tabs.List className={styles.list} aria-label={labels.list}>
        {screens.map(screen => <Tabs.Tab key={screen.id} className={styles.tab} value={screen.id}>{screen.label}</Tabs.Tab>)}
        <Tabs.Indicator className={styles.indicator} />
      </Tabs.List>
      <div className={styles.panels}>
        {screens.map((screen, index) => (
          <Tabs.Panel key={screen.id} className={styles.panel} value={screen.id} keepMounted>
            <p>{screen.text}</p>
            <Zoom src={screen.full} alt={screen.alt} width={screen.width} height={screen.height} openLabel={labels.open} closeLabel={labels.close}>
              <img className={styles.image} src={screen.src} srcSet={screen.srcSet} sizes="(max-width: 1330px) 94vw, 1240px" alt="" width={screen.width} height={screen.height} loading={index ? 'lazy' : undefined} />
            </Zoom>
          </Tabs.Panel>
        ))}
      </div>
    </Tabs.Root>
  );
}
