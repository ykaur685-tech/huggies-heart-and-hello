import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Coffee, Croissant, Heart, Sofa, Sparkles, Users } from "lucide-react";

import { GalleryGrid } from "@/components/site/GalleryGrid";
import { MenuBrowser, type MenuFilter } from "@/components/site/MenuBrowser";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Testimonials } from "@/components/site/Testimonials";
import { VisitSection } from "@/components/site/VisitSection";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";
import { featuredItems, isCategoryId, type CategoryId } from "@/data/menu";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: CategoryId } => {
    const value = search["category"];
    return isCategoryId(value) ? { category: value } : {};
  },
  head: () =>
    pageMeta(
      "HUGGIES — Artisan Coffee, Donuts & Café in Surrey, BC",
      "A little hug in every sip. Freshly brewed coffee, handcrafted donuts and delicious bites at HUGGIES, 19255 Fraser Hwy #110, Surrey, BC.",
    ),
  component: Index,
});

const reasons = [
  {
    icon: Coffee,
    title: "Artisan Coffee",
    text: "Carefully prepared coffee and signature drinks.",
  },
  {
    icon: Croissant,
    title: "Fresh & Delicious",
    text: "A selection of delicious donuts and freshly prepared food.",
  },
  {
    icon: Sofa,
    title: "Cosy Atmosphere",
    text: "A welcoming environment to relax and connect.",
  },
  {
    icon: Sparkles,
    title: "Something for Everyone",
    text: "Coffee, breakfast, vegetarian options, snacks and sweet treats.",
  },
];

const marquee = [
  "Artisan coffee",
  "Handcrafted donuts",
  "Matcha lattes",
  "Fresh breakfast",
  "Vegetarian options",
  "Cosy corners",
  "Sweet treats",
];

function Index() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setCategory = (next: MenuFilter) =>
    navigate({
      to: ".",
      search: () => (next === "all" ? {} : { category: next }),
      resetScroll: false,
      replace: true,
    });

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-espresso text-cream">
        <img
          src={images.hero}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="animate-slow-zoom absolute inset-0 -z-20 size-full object-cover object-[72%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-espresso/95 via-espresso/70 to-espresso/10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/80 via-transparent to-transparent" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pb-24">
          <p className="eyebrow animate-rise flex items-center gap-3 text-caramel">
            <span className="h-px w-10 bg-caramel" /> Coffee · Donuts · Good company
          </p>
          <h1
            className="animate-rise mt-6 max-w-4xl text-[3.25rem] leading-[0.98] sm:text-7xl lg:text-[6.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            A Little <em className="text-caramel">Hug</em> in Every Sip.
          </h1>
          <p
            className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            {site.description}
          </p>
          <div
            className="animate-rise mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <Button asChild variant="caramel" size="xl">
              <Link to="/menu">
                Explore Our Menu <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <a href="#visit">Visit Huggies</a>
            </Button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="animate-rise absolute right-8 top-10 hidden lg:block"
          style={{ animationDelay: "500ms" }}
        >
          <div className="relative grid size-36 place-items-center">
            <svg viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 size-full">
              <defs>
                <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text
                className="fill-cream text-[10.5px] font-semibold uppercase"
                style={{ letterSpacing: "0.26em" }}
              >
                <textPath href="#badge-circle">Freshly brewed · Made with love · Surrey BC ·</textPath>
              </text>
            </svg>
            <Heart className="size-9 fill-caramel text-caramel" />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div aria-hidden="true" className="overflow-hidden border-b border-border bg-sage-soft py-4">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-xl italic text-espresso/80">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((word, i) => (
            <span key={i} className="flex items-center gap-10">
              {word} <span className="text-caramel-deep">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Guest favourites" title="The ones everyone comes back for.">
            Signature drinks, handcrafted donuts and fresh plates. Tap any card for a closer look.
          </SectionHeading>
          <Button asChild variant="outline" size="xl" className="w-fit">
            <Link to="/menu">
              Explore Full Menu <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 90}>
              <ProductCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <img
              src={images.cafeInterior}
              alt="Coffee and cake on an oak table in a bright café with soft arches"
              loading="lazy"
              width={1080}
              height={1920}
              className="aspect-[4/5] w-[82%] rounded-[2rem] object-cover object-[50%_70%] shadow-lift"
            />
            <img
              src={images.cappuccino}
              alt="A cappuccino dusted with cocoa, seen from above"
              loading="lazy"
              width={1920}
              height={1280}
              className="absolute -bottom-8 right-0 aspect-square w-[46%] rounded-[1.75rem] border-8 border-card object-cover object-[44%_50%] shadow-lift"
            />
            <div className="absolute -left-3 top-8 rotate-[-6deg] rounded-2xl bg-caramel px-5 py-3 font-display text-lg italic text-espresso shadow-soft sm:-left-6">
              made with love
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading eyebrow="About HUGGIES" title="More Than Coffee. It's a Feeling.">
              HUGGIES brings together artisan coffee, freshly prepared food and delicious donuts in
              a warm, welcoming space. It is the kind of place where the first sip slows the day
              down a little.
            </SectionHeading>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                "Quality coffee, carefully prepared",
                "Freshly prepared food",
                "Delicious handcrafted-style donuts",
                "Friendly customer service",
                "A comfortable café environment",
                "A place to meet friends, work or relax",
              ].map((point) => (
                <li key={point} className="flex gap-3">
                  <Heart className="mt-1 size-4 shrink-0 fill-caramel text-caramel" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="xl" className="mt-10">
              <Link to="/about">
                Our Story <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Why choose */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHeading eyebrow="Why choose HUGGIES?" title="Four good reasons to stay a while." align="center" />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 90}>
              <div className="group h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-espresso hover:text-cream hover:shadow-lift">
                <span className="grid size-14 place-items-center rounded-2xl bg-sage-soft text-sage-deep transition-colors duration-500 group-hover:bg-caramel group-hover:text-espresso">
                  <reason.icon className="size-6" strokeWidth={1.5} />
                </span>
                <p className="mt-8 font-display text-sm italic text-caramel-deep transition-colors group-hover:text-caramel">
                  0{i + 1}
                </p>
                <h3 className="mt-1 text-2xl">{reason.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-cream/75">
                  {reason.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Signature menu */}
      <section id="signature-menu" className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal>
            <SectionHeading eyebrow="Signature menu" title="Something for every kind of craving.">
              Browse by category, then tap an item for the details.
            </SectionHeading>
          </Reveal>
          <div className="mt-12">
            <MenuBrowser category={category ?? "coffee"} onCategoryChange={setCategory} />
          </div>
          <Button asChild size="xl" className="mt-10">
            <Link to="/menu">
              Explore Full Menu <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <Testimonials />

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Photo gallery" title="Little moments, worth sharing.">
            Fresh coffee, latte art, colourful donuts and cosy corners.
          </SectionHeading>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" size="xl">
              <Link to="/gallery">View Gallery</Link>
            </Button>
            <Button asChild size="xl">
              <a href={site.social.instagram} target="_blank" rel="noreferrer">
                <Users /> Follow on Instagram
              </a>
            </Button>
          </div>
        </Reveal>
        <Reveal className="mt-14">
          <GalleryGrid />
        </Reveal>
      </section>

      <VisitSection />
    </>
  );
}
