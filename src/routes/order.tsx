import { createFileRoute } from "@tanstack/react-router";
import { Info, Minus, Phone, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";

import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { categories, menuItems, type CategoryId } from "@/data/menu";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/order")({
  head: () =>
    pageMeta(
      "Order Now — Build Your Order | HUGGIES",
      "Pick your coffee, donuts and bites from the HUGGIES menu, then call the café on +1 604-427-4114 to place your order.",
    ),
  component: OrderPage,
});

function OrderPage() {
  const [tab, setTab] = useState<CategoryId>("coffee");
  const [basket, setBasket] = useState<Record<string, number>>({});

  const change = (id: string, delta: number) =>
    setBasket((b) => {
      const qty = Math.max(0, (b[id] ?? 0) + delta);
      const next = { ...b };
      if (qty === 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const picked = menuItems.filter((m) => (basket[m.id] ?? 0) > 0);
  const count = picked.reduce((sum, m) => sum + (basket[m.id] ?? 0), 0);

  return (
    <>
      <PageHero eyebrow="Order now" title={<>Build your order, <em className="text-caramel-deep">then give us a call</em>.</>}>
        Choose what you would like and read your list to our team over the phone.
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
        <div role="note" className="flex gap-3 rounded-2xl border border-caramel/50 bg-caramel/10 p-5 text-sm leading-relaxed sm:text-base">
          <Info className="mt-0.5 size-5 shrink-0 text-caramel-deep" />
          <p>
            <strong>Online ordering is not connected yet.</strong> This page is a preview of the
            ordering experience: nothing here is sent to the café and no payment is taken. To place
            a real order, please call {site.phoneDisplay}.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div role="group" aria-label="Choose a menu category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={tab === c.id}
                  onClick={() => setTab(c.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    tab === c.id
                      ? "border-espresso bg-espresso text-cream"
                      : "border-border bg-card text-foreground/75 hover:border-caramel",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {menuItems
                .filter((m) => m.category === tab)
                .map((item) => {
                  const qty = basket[item.id] ?? 0;
                  return (
                    <li
                      key={item.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
                    >
                      <div className="min-w-0">
                        <h3 className="text-xl">{item.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                        <p className="mt-1.5 text-sm font-semibold text-caramel-deep">{item.price}</p>
                      </div>
                      {qty === 0 ? (
                        <Button variant="outline" size="lg" onClick={() => change(item.id, 1)} aria-label={`Add ${item.name}`}>
                          <Plus /> Add
                        </Button>
                      ) : (
                        <div className="flex shrink-0 items-center gap-2">
                          <Button variant="outline" size="icon-lg" onClick={() => change(item.id, -1)} aria-label={`Remove one ${item.name}`}>
                            <Minus />
                          </Button>
                          <span className="w-6 text-center font-semibold" aria-label={`${qty} ${item.name}`}>
                            {qty}
                          </span>
                          <Button size="icon-lg" onClick={() => change(item.id, 1)} aria-label={`Add one more ${item.name}`}>
                            <Plus />
                          </Button>
                        </div>
                      )}
                    </li>
                  );
                })}
            </ul>
          </div>

          <aside aria-label="Your order" className="h-fit rounded-3xl bg-card p-7 shadow-soft lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 text-3xl">
                <ShoppingBag className="size-6 text-caramel-deep" /> Your order
              </h2>
              <span className="rounded-full bg-sage-soft px-3 py-1 text-sm font-semibold text-sage-deep">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </div>

            {picked.length === 0 ? (
              <p className="mt-6 rounded-2xl border border-dashed border-border p-6 text-center text-muted-foreground">
                Nothing added yet. Pick something from the menu to start your list.
              </p>
            ) : (
              <ul className="mt-6 divide-y divide-border">
                {picked.map((item) => (
                  <li key={item.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3">
                    <span className="grid size-8 place-items-center rounded-full bg-cream-deep text-sm font-bold">
                      {basket[item.id]}
                    </span>
                    <span className="min-w-0 truncate font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.price}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <span className="font-semibold">Total</span>
              <span className="text-muted-foreground">Confirmed when you call</span>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Button asChild size="xl">
                <a href={site.phoneHref}>
                  <Phone /> Call to order · {site.phoneDisplay}
                </a>
              </Button>
              {picked.length > 0 ? (
                <Button variant="ghost" size="lg" onClick={() => setBasket({})}>
                  <Trash2 /> Clear list
                </Button>
              ) : null}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              This list stays on your device and is not submitted anywhere.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
