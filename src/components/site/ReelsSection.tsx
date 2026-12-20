import { useEffect, useRef, useState, type TouchEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Loader2, Play, Volume2, VolumeX, X } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/images";
import { CONTACT } from "@/i18n/content";

export interface ReelItem {
  src: string;
  poster: string;
  title: string;
}

export const REELS: ReelItem[] = [
  { src: "/videos/reel-1.mp4", poster: images.hero, title: "EcoOudh Reel 01" },
  { src: "/videos/reel-2.mp4", poster: images.chips, title: "EcoOudh Reel 02" },
  { src: "/videos/reel-3.mp4", poster: images.oil, title: "EcoOudh Reel 03" },
  { src: "/videos/reel-4.mp4", poster: images.ourStory, title: "EcoOudh Reel 04" },
  { src: "/videos/reel-5.mp4", poster: images.homeSustainability, title: "EcoOudh Reel 05" },
  { src: "/videos/reel-6.mp4", poster: images.perfume, title: "EcoOudh Reel 06" },
];

function ReelCard({ reel, onClick }: { reel: ReelItem; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={`Play ${reel.title}`}
      onClick={onClick}
      className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-2xl bg-obsidian text-left shadow-sm transition-shadow duration-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <video
        src={reel.src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="overlay-bottom pointer-events-none absolute inset-0" />
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="inline-flex size-11 items-center justify-center rounded-full border border-on-dark/40 bg-obsidian/55 text-on-dark backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-gold group-hover:text-gold">
          <Play className="ml-0.5 size-4 fill-current" />
        </span>
      </span>
    </button>
  );
}

export function ReelsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [modalLoading, setModalLoading] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const activeReel = activeIndex !== null ? REELS[activeIndex] : null;
  const prev = () => setActiveIndex((i) => (i !== null ? (i - 1 + REELS.length) % REELS.length : 0));
  const next = () => setActiveIndex((i) => (i !== null ? (i + 1) % REELS.length : 0));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section className="container-site pt-20 pb-8 lg:pt-28 lg:pb-10">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow tone="bronze">Social</Eyebrow>
          <h2 className="display-lg mt-6">Watch the Journey</h2>
          <p className="prose-body mt-4 text-muted-foreground">
            From the backyards of Nagaland to your hands – follow our story on Instagram.
          </p>
        </div>
        <a
          href={CONTACT.social[0]?.href ?? "https://www.instagram.com/ecooudh/"}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow inline-flex items-center gap-2 border-b border-obsidian/30 pb-1 text-foreground transition-colors hover:border-bronze hover:text-bronze"
        >
          Follow @EcoOudh <span aria-hidden>→</span>
        </a>
      </Reveal>

      <div className="-mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 pl-[10px] pr-5 pt-[10px] scroll-pl-[10px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:-mx-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:p-0">
        {REELS.map((reel, index) => (
          <Reveal key={reel.src} immediate className="w-[46vw] max-w-[190px] shrink-0 snap-start lg:w-auto lg:max-w-none">
            <ReelCard
              reel={reel}
              onClick={() => {
                setModalLoading(true);
                setActiveIndex(index);
              }}
            />
          </Reveal>
        ))}
      </div>

      <DialogPrimitive.Root
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveIndex(null);
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 text-on-dark outline-none transition-all duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:p-6"
          >
            <DialogPrimitive.Title className="sr-only">
              {activeReel?.title ?? "Social Reel"}
            </DialogPrimitive.Title>

            <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-6 sm:top-6">
              <Button
                type="button"
                variant="outline-light"
                size="icon"
                aria-label={muted ? "Unmute video" : "Mute video"}
                onClick={() => setMuted((m) => !m)}
                className="size-10 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold"
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </Button>
              <DialogPrimitive.Close asChild>
                <Button
                  type="button"
                  variant="outline-light"
                  size="icon"
                  aria-label="Close reel"
                  className="size-10 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold"
                >
                  <X className="size-4" />
                </Button>
              </DialogPrimitive.Close>
            </div>

            <Button
              type="button"
              variant="outline-light"
              size="icon"
              aria-label="Previous reel"
              onClick={prev}
              className="absolute left-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold sm:inline-flex sm:left-6"
            >
              <ChevronLeft className="size-5" />
            </Button>

            {activeReel && (
              <div className="relative aspect-video w-full max-w-4xl max-h-[82svh] overflow-hidden rounded-3xl bg-obsidian shadow-2xl">
                {modalLoading && (
                  <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-obsidian/40">
                    <Loader2 className="size-8 animate-spin text-gold" aria-label="Loading video" />
                  </div>
                )}
                <video
                  key={activeReel.src}
                  src={activeReel.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  muted={muted}
                  onWaiting={() => setModalLoading(true)}
                  onCanPlay={() => setModalLoading(false)}
                  onError={() => setModalLoading(false)}
                  className="h-full w-full object-contain"
                />
              </div>
            )}

            <div className="flex items-center gap-4 sm:hidden">
              <Button
                type="button"
                variant="outline-light"
                size="sm"
                aria-label="Previous reel"
                onClick={prev}
                className="h-9 border-on-dark/25 bg-obsidian/60 px-4 text-xs text-on-dark"
              >
                <ChevronLeft className="size-4" aria-hidden /> Prev
              </Button>
              <Button
                type="button"
                variant="outline-light"
                size="sm"
                aria-label="Next reel"
                onClick={next}
                className="h-9 border-on-dark/25 bg-obsidian/60 px-4 text-xs text-on-dark"
              >
                Next <ChevronRight className="size-4" aria-hidden />
              </Button>
            </div>

            <Button
              type="button"
              variant="outline-light"
              size="icon"
              aria-label="Next reel"
              onClick={next}
              className="absolute right-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold sm:inline-flex sm:right-6"
            >
              <ChevronRight className="size-5" />
            </Button>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}
