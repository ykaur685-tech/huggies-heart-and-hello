import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { GalleryGrid } from "@/components/site/GalleryGrid";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageMeta(
      "Gallery — Coffee, Latte Art, Donuts & Cosy Corners | HUGGIES",
      "A look inside HUGGIES: freshly brewed coffee, latte art, colourful donuts, breakfast and brunch plates and our cosy café.",
    ),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>Little moments, <em className="text-caramel-deep">worth sharing</em>.</>}>
        Tap any photo to see it larger, then use the arrows to browse.
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <GalleryGrid />
        <div className="mt-14 text-center">
          <Button asChild size="xl">
            <a href={site.social.instagram} target="_blank" rel="noreferrer">
              <Instagram /> Follow HUGGIES on Instagram
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
