import { useState } from "react";
import { SlidersHorizontal, SearchX } from "lucide-react";
import type { Product } from "@/lib/catalog.functions";
import { DEFAULT_FILTERS, filterProducts } from "@/lib/shopping";
import { DEPARTMENTS } from "@/lib/departments";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";

export function ProductCollection({ products, departments = false, offersOnly = false }: { products: Product[]; departments?: boolean; offersOnly?: boolean }) {
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, offers: offersOnly });
  const filtered = filterProducts(products, filters);
  const select = "h-10 min-w-0 rounded-md border border-input bg-background px-2 text-sm";
  const reset = () => setFilters({ ...DEFAULT_FILTERS, offers: offersOnly });
  return <>
    <div className="my-5 space-y-3 border-y border-border py-4">
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
        <span className="hidden items-center gap-2 text-sm font-semibold sm:flex"><SlidersHorizontal className="h-4 w-4" />Filters</span>
        {departments && <select aria-label="Filter by department" value={filters.department} className={`${select} col-span-2`} onChange={(e) => setFilters({ ...filters, department: e.target.value })}><option value="all">All Departments</option>{DEPARTMENTS.map((d) => <option key={d.slug} value={d.slug}>{d.short}</option>)}</select>}
        <select aria-label="Price range" className={select} value={filters.price} onChange={(e) => setFilters({ ...filters, price: e.target.value })}><option value="all">Any price</option><option value="under-10000">Under UGX 10,000</option><option value="10000-30000">UGX 10,000–30,000</option><option value="over-30000">Over UGX 30,000</option></select>
        <select aria-label="Sort products" className={select} value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}><option value="popular">Featured first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-primary" checked={filters.inStock} onChange={(e) => setFilters({ ...filters, inStock: e.target.checked })} />In stock only</label>
        {!offersOnly && <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-primary" checked={filters.offers} onChange={(e) => setFilters({ ...filters, offers: e.target.checked })} />On offer</label>}
        <Button variant="link" type="button" onClick={reset} className="h-auto p-0">Reset</Button>
        <span aria-live="polite" className="text-xs text-muted-foreground sm:ml-auto">{filtered.length} products</span>
      </div>
    </div>
    {filtered.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div> : <div className="py-16 text-center"><SearchX className="mx-auto h-10 w-10 text-muted-foreground" /><h2 className="mt-4 text-lg font-bold">No matching products</h2><Button variant="outline" onClick={reset} className="mt-4">Clear filters</Button></div>}
  </>;
}