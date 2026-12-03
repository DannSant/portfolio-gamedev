import { useEffect, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { GalleryItem } from "../data/projects";
import { useLanguage } from "../i18n/LanguageContext";
import { useTranslation } from "../i18n/useTranslation";
import PixelIcon from "./PixelIcon";

type Props = {
  items: GalleryItem[];
  index: number;
  accent: string;
  onIndex: (i: number) => void;
  onClose: () => void;
};

/** Full-screen viewer for a project's screenshots and GIFs. */
export default function Lightbox({ items, index, accent, onIndex, onClose }: Props) {
  const { language } = useLanguage();
  const t = useTranslation();
  const item = items[index];
  const count = items.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % count);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    // capture, so the hero game never sees these keys
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [index, count, onIndex, onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const navBtn =
    "pixel-btn !p-3 shrink-0 disabled:opacity-40 disabled:pointer-events-none";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption[language]}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-night/92 p-4 backdrop-blur-sm sm:p-8"
      style={{ "--pc": accent } as CSSProperties}
      onClick={onClose}
    >
      <figure className="flex w-full max-w-6xl flex-col items-center gap-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex w-full items-center gap-3 sm:gap-5">
          <button type="button" className={navBtn} onClick={() => onIndex((index - 1 + count) % count)} aria-label={t.projects.prev}>
            <PixelIcon name="play" size={12} className="-scale-x-100" />
          </button>
          <div className="pixel-panel min-w-0 flex-1 p-2">
            <img src={item.src} alt={item.caption[language]} className="mx-auto max-h-[72vh] w-full object-contain" />
          </div>
          <button type="button" className={navBtn} onClick={() => onIndex((index + 1) % count)} aria-label={t.projects.next}>
            <PixelIcon name="play" size={12} />
          </button>
        </div>
        <figcaption className="flex max-w-3xl flex-col items-center gap-3 text-center">
          <span className="font-pixel text-[0.5rem] uppercase" style={{ color: accent }}>
            {index + 1} / {count}
          </span>
          <span className="leading-relaxed text-ink/85">{item.caption[language]}</span>
        </figcaption>
        <button type="button" className="pixel-btn" onClick={onClose} autoFocus>
          {t.projects.close}
        </button>
      </figure>
    </div>,
    document.body,
  );
}
