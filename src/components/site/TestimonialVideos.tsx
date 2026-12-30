import { useRef, useState } from "react";
import { Clock3, Play, Quote, Volume2 } from "lucide-react";
import { useT, type L } from "@/lib/i18n";
import firstVideo from "@/assets/temoignage-patient-01.mp4.asset.json";
import firstPoster from "@/assets/temoignage-patient-01.jpg.asset.json";
import secondVideo from "@/assets/temoignage-patient-02.mp4.asset.json";
import secondPoster from "@/assets/temoignage-patient-02.jpg.asset.json";

type Testimonial = {
  video: string;
  poster: string;
  duration: string;
  title: L;
  description: L;
};

const testimonials: Testimonial[] = [
  {
    video: firstVideo.url,
    poster: firstPoster.url,
    duration: "1:07",
    title: { fr: "Témoignage vidéo 01", en: "Video testimonial 01" },
    description: {
      fr: "Une expérience partagée à la Polyclinique La Solumed.",
      en: "An experience shared at Solumed Polyclinic.",
    },
  },
  {
    video: secondVideo.url,
    poster: secondPoster.url,
    duration: "1:26",
    title: { fr: "Témoignage vidéo 02", en: "Video testimonial 02" },
    description: {
      fr: "Les mots d’une patiente après son passage à Solumed.",
      en: "A patient shares her experience after visiting Solumed.",
    },
  },
];

function VideoCard({
  item,
  index,
  registerVideo,
  onPlay,
}: {
  item: Testimonial;
  index: number;
  registerVideo: (index: number, video: HTMLVideoElement | null) => void;
  onPlay: (index: number) => void;
}) {
  const t = useT();
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoElement = useRef<HTMLVideoElement | null>(null);

  const togglePlayback = () => {
    const video = videoElement.current;
    if (!video) return;
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      void video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <article className="overflow-hidden rounded-[2rem] border border-navy/10 bg-card p-3 shadow-card sm:p-4">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-navy-deep">
        <video
          ref={(node) => {
            videoElement.current = node;
            registerVideo(index, node);
          }}
          className="h-full w-full object-cover"
          src={item.video}
          poster={item.poster}
          preload="metadata"
          playsInline
          controls={hasStarted}
          aria-label={t(item.title)}
          onPlay={() => {
            setHasStarted(true);
            setIsPlaying(true);
            onPlay(index);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />

        <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-navy shadow-sm backdrop-blur">
          {t("Témoignage", "Testimonial")} {String(index + 1).padStart(2, "0")}
        </div>
        <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1.5 text-[11px] font-semibold text-navy-foreground backdrop-blur">
          <Clock3 className="size-3.5" />
          {item.duration}
        </div>

        {!isPlaying && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-deep/15">
            <button
              type="button"
              onClick={togglePlayback}
              className="pointer-events-auto flex flex-col items-center gap-3 rounded-2xl p-3 text-navy-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green"
              aria-label={t(hasStarted ? "Reprendre la lecture" : "Lire le témoignage", hasStarted ? "Resume playback" : "Play testimonial")}
            >
              <span className="grid size-16 place-items-center rounded-full bg-brand-green text-brand-foreground shadow-2xl transition-transform duration-300 hover:scale-105">
                <Play className="ml-1 size-7 fill-current" />
              </span>
              <span className="rounded-full bg-navy/80 px-4 py-2 text-xs font-semibold backdrop-blur">
                {t(hasStarted ? "Reprendre la lecture" : "Lire le témoignage", hasStarted ? "Resume playback" : "Play testimonial")}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className="flex items-start gap-3 px-2 pb-2 pt-5 sm:px-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-soft text-brand-green">
          <Quote className="size-5" />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-2xl text-navy">{t(item.title)}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(item.description)}</p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialVideos() {
  const t = useT();
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  const registerVideo = (index: number, video: HTMLVideoElement | null) => {
    videos.current[index] = video;
  };

  const handlePlay = (index: number) => {
    videos.current.forEach((video, otherIndex) => {
      if (otherIndex !== index) video?.pause();
    });
  };

  return (
    <section className="relative overflow-hidden bg-surface px-5 py-16 sm:py-20">
      <div className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-brand-green/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full bg-navy/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-green">
            {t("Témoignages vidéo", "Video testimonials")}
          </p>
          <h2 className="mt-3 font-display text-4xl text-navy sm:text-5xl">
            {t("Ils racontent leur expérience", "They share their experience")}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {t(
              "Découvrez les paroles de patients qui ont choisi de partager leur expérience à la Polyclinique La Solumed.",
              "Hear from patients who chose to share their experience at Solumed Polyclinic.",
            )}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:gap-10">
          {testimonials.map((item, index) => (
            <VideoCard
              key={item.video}
              item={item}
              index={index}
              registerVideo={registerVideo}
              onPlay={handlePlay}
            />
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <Volume2 className="size-4 shrink-0 text-brand-green" />
          {t("Activez le son pour écouter chaque témoignage.", "Turn on the sound to listen to each testimonial.")}
        </p>
      </div>
    </section>
  );
}
