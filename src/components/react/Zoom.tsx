import { Dialog } from '@base-ui/react/dialog';
import type { ReactNode } from 'react';
import styles from './Zoom.module.css';

interface Props { src: string; alt: string; width: number; height: number; openLabel: string; closeLabel: string; children: ReactNode; className?: string; }

/** Opens an image at full size over the page. */
export default function Zoom({ src, alt, width, height, openLabel, closeLabel, children, className = '' }: Props) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className={`${styles.trigger} ${className}`} aria-label={`${openLabel}: ${alt}`}>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.popup}>
          <Dialog.Title className="visually-hidden">{alt}</Dialog.Title>
          <Dialog.Close className={styles.close} aria-label={closeLabel}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 14 14M18 4 4 18" /></svg>
          </Dialog.Close>
          <div className={styles.frame}><img src={src} alt={alt} width={width} height={height} /></div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
