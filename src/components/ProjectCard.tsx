import { useState, type CSSProperties } from "react";
import type { Project, ProjectStatus } from "../data/projects";
import { useLanguage } from "../i18n/LanguageContext";
import { useTranslation } from "../i18n/useTranslation";
import Lightbox from "./Lightbox";
import PixelIcon from "./PixelIcon";

type Props = Project & { index: number };

const BADGE_COLORS: Record<ProjectStatus, string> = {
  wip: "#facc15",
  demo: "#a3e635",
  beta: "#f472b6",
  package: "#22d3ee",
};

export default function ProjectCard({
  title,
  description,
  tech,
  media,
  earlierBuildId,
  gallery,
  note,
  status,
  version,
  accent,
  index,
}: Props) {
  const { language } = useLanguage();
  const t = useTranslation();
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState<number | null>(null);
  const name = title[language];

  const watchLabel = media.kind === "video" ? t.projects.watchDemo : t.projects.watch;
  const cover = media.kind === "youtube" ? `https://i.ytimg.com/vi/${media.id}/hqdefault.jpg` : media.poster;
  const badge = t.projects[status] + (version ? ` · ${version}` : "");

  return (
    <article
      className="pixel-panel group flex w-full flex-col transition-transform duration-200 hover:-translate-y-2"
      style={{ "--pc": accent } as CSSProperties}
    >
      {/* header bar */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 font-pixel text-[0.55rem] uppercase" style={{ background: `${accent}22` }}>
        <span style={{ color: accent }}>
          {t.projects.level} {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={`px-2 py-1 text-night ${status === "wip" ? "animate-pulse" : ""}`}
          style={{ background: BADGE_COLORS[status] }}
        >
          {badge}
        </span>
      </div>

      {/* screen */}
      <div className="relative aspect-video overflow-hidden bg-black">
        {playing ? (
          media.kind === "youtube" ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0`}
              title={name}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video
              className="absolute inset-0 h-full w-full object-contain"
              src={media.src}
              poster={media.poster}
              controls
              autoPlay
              playsInline
            />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group/play absolute inset-0 block h-full w-full cursor-pointer"
            aria-label={`${watchLabel}: ${name}`}
          >
            <img
              src={cover}
              alt=""
              loading="lazy"
              className="h-full w-full scale-105 object-cover transition duration-500 group-hover:scale-110 group-hover:saturate-150"
            />
            <span className="scanlines absolute inset-0 opacity-60" />
            <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="pixel-btn pixel-btn-primary !px-5 !py-4 group-hover/play:scale-110">
                <PixelIcon name="play" size={14} />
                {watchLabel}
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-3xl font-bold" style={{ color: accent }}>
          {name}
        </h3>
        <div className="flex-1">
          <p className="mt-3 leading-relaxed text-ink/75">{description[language]}</p>
          {note && <p className="mt-4 text-xs leading-relaxed text-ink/50 italic">{note[language]}</p>}
        </div>

        {earlierBuildId && (
          <a
            href={`https://www.youtube.com/watch?v=${earlierBuildId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-fit items-center gap-2 font-pixel text-[0.5rem] uppercase text-ink/60 transition-colors hover:text-gold"
          >
            <PixelIcon name="play" size={8} />
            {t.projects.earlier}
          </a>
        )}

        {gallery && gallery.length > 0 && (
          <>
            <p className="mt-6 mb-3 font-pixel text-[0.5rem] uppercase text-ink/50">{t.projects.gallery}</p>
            <ul className="grid grid-cols-5 gap-2">
              {gallery.map((item, i) => (
                <li key={item.src}>
                  <button
                    type="button"
                    onClick={() => setShown(i)}
                    className="block aspect-video w-full cursor-pointer overflow-hidden bg-night shadow-[0_0_0_2px_#3b2a7a] transition hover:-translate-y-0.5 hover:shadow-[0_0_0_2px_var(--pc)] focus-visible:shadow-[0_0_0_2px_var(--pc)] focus-visible:outline-none"
                    aria-label={item.caption[language]}
                  >
                    <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-6 mb-3 font-pixel text-[0.5rem] uppercase text-ink/50">{t.projects.items}</p>
        <ul className="flex flex-wrap gap-3">
          {tech.map((item) => (
            <li key={item} className="pixel-chip text-ink/90">
              <span className="h-1.5 w-1.5" style={{ background: accent }} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {gallery && shown !== null && (
        <Lightbox items={gallery} index={shown} accent={accent} onIndex={setShown} onClose={() => setShown(null)} />
      )}
    </article>
  );
}
