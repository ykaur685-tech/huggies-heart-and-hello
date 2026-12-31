import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("Privacy Policy | HUGGIES", "How HUGGIES handles the information you share through this website."),
  component: LegalPage,
});

const sections: { heading: string; body: string }[] = [
  { heading: "What we collect", body: "When you send a message through the contact form we receive your name, email address, subject and message." },
  { heading: "How we use it", body: "We use these details only to read and reply to your message." },
  { heading: "Online ordering", body: "The order page on this website is a preview. Items you add stay on your device and are not sent to us." },
  { heading: "Maps and social links", body: "The map is provided by Google Maps, and links to Instagram and Facebook open those services, which have their own privacy policies." },
];

function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy">
        This is a starting draft and has not been reviewed by a legal professional. Please replace
        it with the final wording before launch.
      </PageHero>
      <section className="mx-auto max-w-3xl space-y-10 px-5 py-16 sm:px-8 lg:py-24">
        {sections.map((s) => (
          <div key={s.heading}>
            <h2 className="text-3xl">{s.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
        <p className="border-t border-border pt-8 text-muted-foreground">
          Questions? Call {site.phoneDisplay} or{" "}
          <Link to="/contact" className="font-semibold text-foreground underline underline-offset-4">
            send us a message
          </Link>
          .
        </p>
      </section>
    </>
  );
}
