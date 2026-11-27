"use client";

import { useTranslate } from "i18n/provider";

import { CloseButton, Image, Modal } from "@mantine/core";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { useState } from "react";
import styles from "./resume.module.css";

type Item = { src: string; caption: string; detail?: string };

export function Gallery({
  label,
  items,
  thumbnails = false,
}: {
  label: string;
  items: Item[];
  thumbnails?: boolean;
}) {
  const t = useTranslate();
  const [selected, setSelected] = useState<number | null>(null);
  const item = selected === null ? null : items[selected];
  const canMove = items.length > 1;
  const close = () => setSelected(null);
  const move = (step: number) => {
    setSelected((index) =>
      index === null ? null : (index + step + items.length) % items.length,
    );
  };

  return (
    <>
      <div
        className={thumbnails ? styles.thumbnails : styles.certificates}
        aria-label={label}
        role="group"
      >
        {items.map(({ src, caption, detail }, index) => (
          <button
            type="button"
            key={src}
            onClick={() => setSelected(index)}
            aria-label={t("Открыть: {caption}", { caption })}
            aria-haspopup="dialog"
          >
            <Image src={src} alt="" loading="lazy" />
            {!thumbnails && (
              <span className={styles.certificateCaption}>
                <strong>{caption}</strong>
                {detail && <span>{detail}</span>}
              </span>
            )}
          </button>
        ))}
      </div>
      <Modal
        opened={item !== null}
        onClose={close}
        title={item?.caption ?? label}
        withCloseButton={false}
        size={thumbnails ? "xl" : 1120}
        classNames={{
          content: styles.galleryModal,
          header: styles.galleryHeader,
        }}
        overlayProps={{ backgroundOpacity: 0.82 }}
        centered
        onKeyDown={(event) => {
          if (
            canMove &&
            (event.key === "ArrowLeft" || event.key === "ArrowRight")
          ) {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {item && (
          <>
            <div className={styles.galleryFrame}>
              <CloseButton
                className={styles.galleryClose}
                aria-label={t("Закрыть просмотр")}
                data-autofocus
                onClick={close}
              />
              <Image
                key={item.src}
                className={
                  thumbnails
                    ? styles.galleryImage
                    : `${styles.galleryImage} ${styles.certificateImage}`
                }
                src={item.src}
                alt={item.caption}
              />
            </div>
            {item.detail && (
              <p className={styles.certificateDetail}>{item.detail}</p>
            )}
            {canMove && (
              <div className={styles.galleryControls}>
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label={
                    thumbnails
                      ? t("Предыдущее изображение")
                      : t("Предыдущий сертификат")
                  }
                >
                  <IconArrowLeft size={20} aria-hidden="true" />
                </button>
                <span aria-live="polite" aria-atomic="true">
                  <span className={styles.srOnly}>{item.caption}. </span>
                  {(selected ?? 0) + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label={
                    thumbnails
                      ? t("Следующее изображение")
                      : t("Следующий сертификат")
                  }
                >
                  <IconArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
