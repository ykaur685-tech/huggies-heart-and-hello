import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryPhotos } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryGrid({ limit }: { limit?: number }) {
  const photos = limit ? galleryPhotos.slice(0, limit) : galleryPhotos;
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : photos[active];

  const step = (dir: number) =>
    setActive((a) => (a === null ? a : (a + dir + photos.length) % photos.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActive((a) => (a === null ? a : (a + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setActive((a) => (a === null ? a : (a - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photos.length]);

  return (
    <>
      <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[17rem]">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Open photo: ${photo.caption}`}
            className={cn(
              "group relative overflow-hidden rounded-2xl bg-cream-deep focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:rounded-3xl",
              photo.span,
            )}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ objectPosition: photo.position ?? "center" }}
            />
            <span className="absolute inset-0 bg-linear-to-t from-espresso/75 via-espresso/0 to-espresso/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
            <span className="absolute inset-x-4 bottom-4 translate-y-2 text-left font-display text-lg text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => (o ? undefined : setActive(null))}>
        <DialogContent className="max-w-4xl gap-0 overflow-hidden rounded-3xl border-0 bg-espresso p-0 text-cream sm:rounded-3xl [&>button]:text-cream">
          {current ? (
            <>
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[72vh] w-full object-contain"
              />
              <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                <div className="min-w-0">
                  <DialogTitle className="font-display text-xl font-normal">
                    {current.caption}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-cream/60">
                    Photo {(active ?? 0) + 1} of {photos.length}
                  </DialogDescription>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="grid size-11 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-espresso"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="grid size-11 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-espresso"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
