import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface ProductLightboxProps {
  images: LightboxImage[];
  open: boolean;
  index: number;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
  title?: string;
}

export function ProductLightbox({
  images,
  open,
  index,
  onOpenChange,
  onIndexChange,
  title = "Product gallery",
}: ProductLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const total = images.length;
  const current = images[index] ?? images[0];

  useEffect(() => {
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  }, [index, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((index + 1) % total);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((index - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, index, total, onIndexChange]);

  if (!current || total === 0) return null;

  const prev = () => onIndexChange((index - 1 + total) % total);
  const next = () => onIndexChange((index + 1) % total);
  const formatCount = (n: number) => String(n).padStart(2, "0");

  const handleImageClick = (event: MouseEvent<HTMLImageElement>) => {
    event.stopPropagation();
    if (!zoomed) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      setOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
      setZoomed(true);
    } else {
      setZoomed(false);
    }
  };

  const handleImageMove = (event: MouseEvent<HTMLImageElement>) => {
    if (!zoomed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (zoomed || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (zoomed || touchStartX.current === null || touchStartY.current === null) return;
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
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md transition-opacity duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col justify-between p-4 text-on-dark outline-none transition-all duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:p-6 lg:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) onOpenChange(false);
          }}
        >
          <DialogPrimitive.Title className="sr-only">
            {title} — photo {index + 1} of {total}
          </DialogPrimitive.Title>

          {/* Top bar: counter + zoom & close controls */}
          <div className="relative z-20 flex items-center justify-between">
            <p className="eyebrow tabular-nums text-on-dark-muted">
              {formatCount(index + 1)} <span className="mx-1 text-on-dark/35">/</span> {formatCount(total)}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline-light"
                size="icon"
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                aria-pressed={zoomed}
                onClick={() => setZoomed((z) => !z)}
                className="size-10 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold"
              >
                {zoomed ? <ZoomOut className="size-4" aria-hidden /> : <ZoomIn className="size-4" aria-hidden />}
              </Button>
              <DialogPrimitive.Close asChild>
                <Button
                  type="button"
                  variant="outline-light"
                  size="icon"
                  aria-label="Close lightbox"
                  className="size-10 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold"
                >
                  <X className="size-4" aria-hidden />
                </Button>
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Center image stage */}
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center py-4 sm:px-14"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={(event) => {
              if (event.target === event.currentTarget) onOpenChange(false);
            }}
          >
            {total > 1 && (
              <Button
                type="button"
                variant="outline-light"
                size="icon"
                aria-label="Previous photo"
                onClick={(event) => {
                  event.stopPropagation();
                  prev();
                }}
                className="absolute left-0 top-1/2 z-20 hidden size-11 -translate-y-1/2 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold sm:inline-flex"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </Button>
            )}

            <div
              className={cn(
                "relative flex max-h-full max-w-full items-center justify-center overflow-hidden",
                zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
              )}
              onClick={(event) => {
                if (event.target === event.currentTarget) onOpenChange(false);
              }}
            >
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                onClick={handleImageClick}
                onMouseMove={handleImageMove}
                style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
                className={cn(
                  "max-h-[68svh] w-auto max-w-full select-none object-contain transition-transform duration-300 ease-out sm:max-h-[72svh]",
                  zoomed ? "scale-[2]" : "scale-100",
                )}
              />
            </div>

            {total > 1 && (
              <Button
                type="button"
                variant="outline-light"
                size="icon"
                aria-label="Next photo"
                onClick={(event) => {
                  event.stopPropagation();
                  next();
                }}
                className="absolute right-0 top-1/2 z-20 hidden size-11 -translate-y-1/2 border-on-dark/25 bg-obsidian/60 text-on-dark hover:border-gold hover:text-gold sm:inline-flex"
              >
                <ChevronRight className="size-5" aria-hidden />
              </Button>
            )}
          </div>

          {/* Bottom thumbnails + mobile prev/next */}
          <div
            className="relative z-20 flex flex-col items-center gap-3"
            onClick={(event) => {
              if (event.target === event.currentTarget) onOpenChange(false);
            }}
          >
            {total > 1 && (
              <div className="flex items-center gap-2 sm:gap-3" role="list" aria-label="Gallery thumbnails">
                {images.map((photo, i) => (
                  <button
                    key={`${photo.src}-${i}`}
                    type="button"
                    aria-label={`View photo ${i + 1}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => onIndexChange(i)}
                    className={cn(
                      "group relative size-14 overflow-hidden border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:size-16",
                      i === index
                        ? "border-gold opacity-100 ring-1 ring-gold"
                        : "border-on-dark/25 opacity-55 hover:border-on-dark/60 hover:opacity-90",
                    )}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}

            {total > 1 && (
              <div className="flex items-center gap-4 sm:hidden">
                <Button
                  type="button"
                  variant="outline-light"
                  size="sm"
                  aria-label="Previous photo"
                  onClick={prev}
                  className="h-9 border-on-dark/25 bg-obsidian/60 px-4 text-xs text-on-dark"
                >
                  <ChevronLeft className="size-4" aria-hidden /> Prev
                </Button>
                <Button
                  type="button"
                  variant="outline-light"
                  size="sm"
                  aria-label="Next photo"
                  onClick={next}
                  className="h-9 border-on-dark/25 bg-obsidian/60 px-4 text-xs text-on-dark"
                >
                  Next <ChevronRight className="size-4" aria-hidden />
                </Button>
              </div>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
