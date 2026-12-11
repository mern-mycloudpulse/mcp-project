'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from './LifeAlbum.module.scss';

type GalleryProps = { title: string; count: number; imageDir: string };

export function LifeAlbumGallery({ title, count, imageDir }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);

  function viewPhoto(number: number) {
    setSelected(number);
    dialog.current?.showModal();
  }

  return (
    <section className={`wrap ${styles.gallery}`} aria-labelledby="album-photos">
      <h2 id="album-photos">Photo gallery</h2>
      <ul className={styles.grid}>
        {Array.from({ length: count }, (_, index) => {
          const number = index + 1;
          return (
            <li key={number}>
              <button
                type="button"
                className={styles.photo}
                aria-label={`View ${title} photo ${number} at full size`}
                aria-haspopup="dialog"
                onClick={() => viewPhoto(number)}
              >
                <Image
                  src={`${imageDir}/${number}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 540px) 100vw, (max-width: 860px) 50vw, 33vw"
                  unoptimized
                />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={selected === null ? 'Full-size photo' : `${title} photo ${selected}`}
        onClose={() => setSelected(null)}
      >
        <form method="dialog" className={styles.viewerActions}>
          <button type="submit" className={styles.viewerClose}>Close photo</button>
        </form>
        <div className={styles.viewerImage}>
          {selected !== null && (
            <Image
              src={`${imageDir}/${selected}.webp`}
              alt={`${title} photo ${selected}`}
              fill
              sizes="100vw"
              loading="eager"
              unoptimized
            />
          )}
        </div>
      </dialog>
    </section>
  );
}
