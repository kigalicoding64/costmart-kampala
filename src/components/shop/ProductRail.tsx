import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { Product } from "@/lib/catalog.functions";
import { ProductCard } from "./ProductCard";

export function ProductRail({ title, slug, count, products }: { title: string; slug: string; count: number; products: Product[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10">
      <div className="mb-4 flex items-end justify-between gap-3 border-b-2 border-border">
        <h2 className="-mb-0.5 border-b-2 border-brand-red pb-2 text-lg font-extrabold md:text-2xl">{title}</h2>
        <Link to="/category/$slug" params={{ slug }} className="mb-2 flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:text-primary-deep">
          View All ({count}+) <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2">
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[30%] md:w-[23%] lg:w-[18.5%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
