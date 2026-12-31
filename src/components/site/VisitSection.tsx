import { Clock, MapPin, Navigation, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { directionsUrl, mapEmbedUrl, openingHours, site } from "@/data/site";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function VisitSection() {
  return (
    <section id="visit" className="bg-cream-deep">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHeading eyebrow="Location & visit us" title="Your Next Favourite Coffee Spot Is Here.">
            Pop in for a coffee, stay for a donut. You will find us on Fraser Highway in Surrey.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-3xl bg-card p-7 shadow-soft sm:p-9">
              <div className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-deep">
                  <MapPin className="size-5" />
                </span>
                <address className="not-italic leading-relaxed">
                  <span className="font-display text-2xl tracking-[0.12em]">{site.name}</span>
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.country}
                </address>
              </div>
              <div className="mt-6 flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-deep">
                  <Phone className="size-5" />
                </span>
                <div className="leading-relaxed">
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href={site.phoneHref} className="text-lg font-semibold hover:text-caramel-deep">
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="xl">
                  <a href={directionsUrl} target="_blank" rel="noreferrer">
                    <Navigation /> Get Directions
                  </a>
                </Button>
                <Button asChild variant="outline" size="xl">
                  <a href={site.phoneHref}>
                    <Phone /> Call Us
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-3xl bg-card p-7 shadow-soft sm:p-9">
              <div className="flex items-center gap-3">
                <Clock className="size-5 text-caramel-deep" />
                <h3 className="text-2xl">Opening hours</h3>
              </div>
              <dl className="mt-5 divide-y divide-border">
                {openingHours.map((row) => (
                  <div key={row.day} className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="font-medium">{row.day}</dt>
                    <dd className="text-muted-foreground">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">
                Our hours are being confirmed. Please call ahead before you visit.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="min-h-[24rem] overflow-hidden rounded-3xl shadow-soft lg:min-h-full">
            <iframe
              title="Map showing HUGGIES at 19255 Fraser Hwy #110, Surrey, BC"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[24rem] border-0"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
