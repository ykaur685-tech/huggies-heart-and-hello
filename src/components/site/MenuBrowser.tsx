import { categories, menuItems, type CategoryId } from "@/data/menu";
import { cn } from "@/lib/utils";

import { MenuCard } from "./ProductCard";

export type MenuFilter = CategoryId | "all";

export function MenuBrowser({
  category,
  onCategoryChange,
}: {
  category: MenuFilter;
  onCategoryChange: (category: MenuFilter) => void;
}) {
  const filters: { id: MenuFilter; label: string }[] = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({ id: c.id, label: c.label })),
  ];
  const shown = categories.filter((c) => category === "all" || c.id === category);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter menu by category"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {filters.map((f) => {
          const active = f.id === category;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(f.id)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                active
                  ? "border-espresso bg-espresso text-cream shadow-soft"
                  : "border-border bg-card text-foreground/75 hover:border-caramel hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-14">
        {shown.map((c) => {
          const items = menuItems.filter((m) => m.category === c.id);
          return (
            <div key={c.id}>
              <div className="flex items-end justify-between gap-4 border-b border-foreground/15 pb-4">
                <h3 className="text-3xl sm:text-4xl">{c.label}</h3>
                <span className="text-sm text-muted-foreground">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Prices are being finalised and will be added here soon. Please ask in store or call us for
        current prices and allergen information.
      </p>
    </div>
  );
}
