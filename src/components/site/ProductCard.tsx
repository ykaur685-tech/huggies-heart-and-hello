import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Coffee, Croissant, CupSoda, Salad } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { categoryLabel, type CategoryId, type MenuItem } from "@/data/menu";
import { cn } from "@/lib/utils";

const categoryIcon: Record<CategoryId, typeof Coffee> = {
  coffee: Coffee,
  specialty: CupSoda,
  donuts: Croissant,
  meals: Salad,
};

function ItemDialog({
  item,
  open,
  onOpenChange,
}: {
  item: MenuItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const Icon = categoryIcon[item.category];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl gap-0 overflow-y-auto rounded-3xl border-0 p-0 sm:rounded-3xl">
        <div className="grid sm:grid-cols-2">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="aspect-[4/3] size-full object-cover sm:aspect-auto sm:min-h-[26rem] sm:rounded-l-3xl"
              style={{ objectPosition: item.imagePosition ?? "center" }}
            />
          ) : (
            <div className="grid aspect-[4/3] place-items-center bg-sage-soft sm:aspect-auto sm:min-h-[26rem] sm:rounded-l-3xl">
              <Icon className="size-20 text-sage-deep" strokeWidth={1} />
            </div>
          )}
          <div className="flex flex-col p-7 sm:p-9">
            <p className="eyebrow text-caramel-deep">{categoryLabel(item.category)}</p>
            <DialogTitle className="mt-3 font-display text-4xl font-normal leading-tight">
              {item.name}
            </DialogTitle>
            <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground">
              {item.description}
            </DialogDescription>
            {item.tag ? (
              <span className="mt-5 w-fit rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-sage-deep">
                {item.tag}
              </span>
            ) : null}
            <div className="mt-8 border-t border-border pt-5">
              <p className="font-display text-2xl">{item.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Price to be confirmed. Ask in store or give us a call.
              </p>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Button asChild size="lg">
                <Link to="/order">Start an order</Link>
              </Button>
              <Button variant="outline" size="lg" onClick={() => onOpenChange(false)}>
                Keep browsing
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Tall photo card used for featured products. */
export function ProductCard({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${item.name}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-card text-left shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          {item.image ? (
            <img
              src={item.image}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ objectPosition: item.imagePosition ?? "center" }}
            />
          ) : null}
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-espresso backdrop-blur-sm">
            {categoryLabel(item.category)}
          </span>
          <span className="absolute bottom-4 right-4 grid size-11 translate-y-3 place-items-center rounded-full bg-cream text-espresso opacity-0 shadow-soft transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-2xl leading-tight">{item.name}</h3>
            <span className="shrink-0 text-sm font-semibold text-caramel-deep">{item.price}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        </div>
      </button>
      <ItemDialog item={item} open={open} onOpenChange={setOpen} />
    </>
  );
}

/** Compact row card used in the menu list. */
export function MenuCard({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const Icon = categoryIcon[item.category];
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${item.name}`}
        className="group grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel/60 hover:shadow-soft focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-5 sm:p-4"
      >
        <div
          className={cn(
            "size-20 shrink-0 overflow-hidden rounded-xl sm:size-24",
            !item.image && "grid place-items-center bg-sage-soft",
          )}
        >
          {item.image ? (
            <img
              src={item.image}
              alt=""
              loading="lazy"
              width={96}
              height={96}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
              style={{ objectPosition: item.imagePosition ?? "center" }}
            />
          ) : (
            <Icon className="size-8 text-sage-deep" strokeWidth={1.25} />
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <h3 className="min-w-0 text-xl leading-tight sm:text-2xl">{item.name}</h3>
            <span
              aria-hidden="true"
              className="hidden h-px min-w-6 flex-1 translate-y-[-4px] border-b border-dotted border-foreground/25 sm:block"
            />
            <span className="ml-auto shrink-0 text-sm font-semibold text-caramel-deep">
              {item.price}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          {item.tag ? (
            <span className="mt-2 inline-block rounded-full bg-sage-soft px-2.5 py-0.5 text-[0.7rem] font-semibold text-sage-deep">
              {item.tag}
            </span>
          ) : null}
        </div>
      </button>
      <ItemDialog item={item} open={open} onOpenChange={setOpen} />
    </>
  );
}
