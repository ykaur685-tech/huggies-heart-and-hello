import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { VisitSection } from "@/components/site/VisitSection";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "Contact & Location — 19255 Fraser Hwy, Surrey, BC | HUGGIES",
      "Find HUGGIES at 19255 Fraser Hwy #110, Surrey, BC V3S 7C9. Call +1 604-427-4114, get directions or send us a message.",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Say hello. <em className="text-caramel-deep">We'd love to hear from you.</em></>}>
        Questions, feedback or a big donut order in mind? Send us a note or call{" "}
        <a href={site.phoneHref} className="font-semibold text-foreground underline underline-offset-4">
          {site.phoneDisplay}
        </a>
        .
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
        <div>
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">Send us a message</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Fill in the form and your message goes straight to the HUGGIES team. For anything
            urgent, calling us is quickest.
          </p>
        </div>
        <ContactForm />
      </section>
      <VisitSection />
    </>
  );
}
