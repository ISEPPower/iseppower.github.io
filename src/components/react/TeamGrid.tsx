import { Dialog } from '@base-ui/react/dialog';
import styles from './TeamGrid.module.css';

export interface Person { name: string; role?: string; bio: string[]; photo?: string; initials: string; email?: string; linkedin?: string; github?: string; }
interface Props { people: Person[]; labels: { close: string; email: string }; }

/** Turns **bold** and *italic* markers into elements. */
const rich = (text: string) => text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) =>
  part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part.startsWith('*') && part.length > 2 ? <em key={index}>{part.slice(1, -1)}</em> : part);

const Photo = ({ person }: { person: Person }) => person.photo
  ? <img className={styles.photo} src={person.photo} alt="" width={640} height={640} loading="lazy" />
  : <span className={`${styles.photo} ${styles.initials}`} aria-hidden="true">{person.initials}</span>;

export default function TeamGrid({ people, labels }: Props) {
  return (
    <ul className={styles.grid}>
      {people.map(person => (
        <li key={person.name}>
          <Dialog.Root>
            <Dialog.Trigger className={styles.card}>
              <Photo person={person} />
              <span className={styles.name}>{person.name}</span>
              <span className={styles.role}>{person.role}</span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className={styles.backdrop} />
              <Dialog.Popup className={styles.popup}>
                <Dialog.Close className={styles.close} aria-label={labels.close}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 14 14M18 4 4 18" /></svg>
                </Dialog.Close>
                <Photo person={person} />
                <div className={styles.text}>
                  <Dialog.Title className={styles.title}>{person.name}</Dialog.Title>
                  <p className={styles.role}>{person.role}</p>
                  <Dialog.Description render={<div />} className={styles.bio}>{person.bio.map((paragraph, index) => <p key={index}>{rich(paragraph)}</p>)}</Dialog.Description>
                  <p className={styles.links}>
                    {person.linkedin && <a href={person.linkedin}>LinkedIn</a>}
                    {person.github && <a href={person.github}>GitHub</a>}
                    {person.email && <a href={`mailto:${person.email}`}>{labels.email}</a>}
                  </p>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </li>
      ))}
    </ul>
  );
}
