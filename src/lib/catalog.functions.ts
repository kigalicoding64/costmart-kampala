import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { publicClient, PRODUCT_COLUMNS } from "./catalog.server";
import { RELATED_DEPARTMENTS, selectRelatedProducts } from "./related-products";

export type Product = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  unit: string;
  price_ugx: number;
  compare_at_price_ugx: number | null;
  stock: number;
  images: string[];
  is_featured: boolean;
  rating_avg: number;
};
export type Category = { slug: string; name: string; short_name: string; sort_order: number; image_url: string | null };

export const getCategories = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient().from("categories").select("*").order("sort_order");
  if (error) throw new Error("Could not load departments");
  return data as Category[];
});

export const getHome = createServerFn({ method: "GET" }).handler(async () => {
  const sb = publicClient();
  const [{ data: cats, error: e1 }, { data: prods, error: e2 }, counts] = await Promise.all([
    sb.from("categories").select("*").order("sort_order"),
    sb.from("products").select(PRODUCT_COLUMNS).eq("is_featured", true).order("title").limit(200),
    sb.from("products").select("category"),
  ]);
  if (e1 || e2) throw new Error("Could not load the store");
  const countMap: Record<string, number> = {};
  for (const r of counts.data ?? []) countMap[r.category] = (countMap[r.category] ?? 0) + 1;
  return {
    categories: (cats ?? []) as Category[],
    products: (prods ?? []) as unknown as Product[],
    counts: countMap,
  };
});

export const getCategoryProducts = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1).max(50), sort: z.string().max(20) }).parse(d))
  .handler(async ({ data }) => {
    const sb = publicClient();
    const { data: cat } = await sb.from("categories").select("*").eq("slug", data.slug).maybeSingle();
    if (!cat) throw notFound();
    let q = sb.from("products").select(PRODUCT_COLUMNS).eq("category", data.slug);
    if (data.sort === "price-asc") q = q.order("price_ugx", { ascending: true });
    else if (data.sort === "price-desc") q = q.order("price_ugx", { ascending: false });
    else q = q.order("is_featured", { ascending: false }).order("title");
    const { data: prods, error } = await q.limit(500);
    if (error) throw new Error("Could not load products");
    return { category: cat as Category, products: (prods ?? []) as unknown as Product[] };
  });

export const searchProducts = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ q: z.string().max(80), category: z.string().max(50) }).parse(d))
  .handler(async ({ data }) => {
    const term = data.q.trim().replace(/[%,()]/g, " ");
    let q = publicClient().from("products").select(PRODUCT_COLUMNS).order("is_featured", { ascending: false }).order("title").limit(500);
    if (term) q = q.or(`title.ilike.%${term}%,unit.ilike.%${term}%,description.ilike.%${term}%`);
    if (data.category && data.category !== "all") q = q.eq("category", data.category);
    const { data: prods, error } = await q;
    if (error) throw new Error("Could not search products. Please try again.");
    return (prods ?? []) as unknown as Product[];
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1).max(160) }).parse(d))
  .handler(async ({ data }) => {
    const sb = publicClient();
    const { data: product, error } = await sb.from("products").select(PRODUCT_COLUMNS).eq("slug", data.slug).maybeSingle();
    if (error) throw new Error("Could not load this product");
    if (!product) throw notFound();
    const departments = [product.category, ...(RELATED_DEPARTMENTS[product.category] ?? [])];
    const { data: related, error: relatedError } = await sb.from("products").select(PRODUCT_COLUMNS).in("category", departments).neq("id", product.id).gt("stock", 0).order("is_featured", { ascending: false }).order("title").limit(200);
    if (relatedError) throw new Error("Could not load related products");
    return { product: product as unknown as Product, related: selectRelatedProducts(product, (related ?? []) as unknown as Product[]) };
  });

export const getProductsByIds = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ ids: z.array(z.string().uuid()).max(300) }).parse(d))
  .handler(async ({ data }) => {
    if (!data.ids.length) return [] as Product[];
    const { data: products, error } = await publicClient().from("products").select(PRODUCT_COLUMNS).in("id", data.ids).order("title").limit(300);
    if (error) throw new Error("Could not load products");
    return (products ?? []) as unknown as Product[];
  });

export const getDeals = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient().from("products").select(PRODUCT_COLUMNS).not("compare_at_price_ugx", "is", null).order("is_featured", { ascending: false }).order("title").limit(500);
  if (error) throw new Error("Could not load offers");
  return (data ?? []) as unknown as Product[];
});
