import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms and Conditions | HUGGIES", "The terms for using the HUGGIES website."),
  component: LegalPage,
});

const sections: { heading: string; body: string }[] = [
  { heading: "Using this website", body: "This website shares information about HUGGIES, our menu and how to find us. Please use it lawfully and respectfully." },
  { heading: "Menu and prices", body: "Menu items, prices and opening hours shown here may change and are confirmed in store." },
  { heading: "Ordering", body: "Online ordering is not available through this website yet. Orders are placed in store or by phone." },
  { heading: "Customer feedback shown", body: "The rating and comments on the homepage are supplied reference information and are not verified reviews of HUGGIES." },
];

function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions">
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
