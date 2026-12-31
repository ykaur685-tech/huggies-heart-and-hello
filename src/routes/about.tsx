import { createFileRoute, Link } from "@tanstack/react-router";
import { Coffee, Croissant, Heart, Salad, Smile, Sofa } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About Us — More Than Coffee, It's a Feeling | HUGGIES",
      "HUGGIES is a warm, welcoming café in Surrey, BC bringing together artisan coffee, freshly prepared food, delicious donuts and a friendly community atmosphere.",
    ),
  component: AboutPage,
});

const values = [
  { icon: Coffee, title: "Quality coffee", text: "Every cup is prepared with care, from a quick espresso to a slow signature latte." },
  { icon: Salad, title: "Freshly prepared food", text: "Bagels, toasts, paninis and bowls, made fresh for breakfast and lunch." },
  { icon: Croissant, title: "Delicious donuts", text: "Handcrafted-style donuts in playful flavours, with vegan options too." },
  { icon: Smile, title: "Friendly service", text: "A warm hello and a team that is happy to help you choose." },
  { icon: Sofa, title: "A comfortable café", text: "Soft light, comfy seats and room to settle in." },
  { icon: Heart, title: "A place to belong", text: "Meet friends, get some work done or simply relax for a while." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>More Than Coffee. <em className="text-caramel-deep">It's a Feeling.</em></>}>
        HUGGIES is a little corner of Surrey made for comfort, conversations and good coffee.
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
        <Reveal>
          <img
            src={images.friends}
            alt="Two friends laughing over coffee and donuts by the café window"
            width={1536}
            height={1024}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
          />
        </Reveal>
        <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p className="eyebrow text-caramel-deep">Our story</p>
          <h2 className="text-4xl leading-[1.05] text-foreground sm:text-5xl">
            A café that feels like a hug.
          </h2>
          <p>
            HUGGIES brings together the things that make a café worth returning to: artisan coffee,
            freshly prepared food, delicious donuts and a warm community atmosphere.
          </p>
          <p>
            We believe a good café is about more than what is in the cup. It is the friendly face
            behind the counter, the comfortable seat by the window and the feeling that you are
            welcome to stay as long as you like.
          </p>
          <p>
            Whether you are grabbing a quick Americano, catching up with friends over donuts or
            settling in with your laptop, there is a little hug in every sip.
          </p>
        </Reveal>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <SectionHeading eyebrow="What we care about" title="The little things, done properly." align="center" />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 90}>
                <div className="h-full rounded-3xl border border-border bg-background p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-soft text-sage-deep">
                    <v.icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 text-2xl">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-espresso px-7 py-16 text-center text-cream sm:px-16 sm:py-24">
          <img
            src={images.barista}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 size-full object-cover opacity-30"
          />
          <h2 className="mx-auto max-w-2xl text-4xl leading-[1.05] sm:text-6xl">
            Come in. Your cup is waiting.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="caramel" size="xl">
              <Link to="/menu">Explore Our Menu</Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/contact">Visit Huggies</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
