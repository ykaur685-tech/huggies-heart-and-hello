import { createFileRoute, Link } from "@tanstack/react-router";

import { MenuBrowser, type MenuFilter } from "@/components/site/MenuBrowser";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { isCategoryId, type CategoryId } from "@/data/menu";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): { category?: CategoryId } => {
    const value = search["category"];
    return isCategoryId(value) ? { category: value } : {};
  },
  head: () =>
    pageMeta(
      "Our Menu — Coffee, Specialty Drinks, Donuts & Breakfast | HUGGIES",
      "Browse the HUGGIES menu: espresso and signature lattes, matcha and iced Spanish lattes, handcrafted donuts, bagels, avocado toast, paninis and buddha bowls.",
    ),
  component: MenuPage,
});

function MenuPage() {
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
      <PageHero eyebrow="Our menu" title={<>Brewed, baked and <em className="text-caramel-deep">made fresh</em>.</>}>
        Coffee and espresso, specialty drinks, donuts and bakery, breakfast and light meals. Expect
        to spend around {site.averageSpend}.
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <MenuBrowser category={category ?? "all"} onCategoryChange={setCategory} />
        <div className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-espresso p-8 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <h2 className="text-3xl sm:text-4xl">Found something you fancy?</h2>
            <p className="mt-2 text-cream/75">Put your order together, then give us a call.</p>
          </div>
          <Button asChild variant="caramel" size="xl">
            <Link to="/order">Order Now</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
