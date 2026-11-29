import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useFavourites } from "@/hooks/use-favourites";
import { useCart } from "@/hooks/use-cart";
import { getProductsByIds } from "@/lib/catalog.functions";
import { ProductCollection } from "@/components/shop/ProductCollection";
import { CatalogueLoading } from "@/components/shop/CatalogueStates";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/favourites")({
  head: () => ({ meta: [{ title: "My Favourites — CostMart Supermarket" }, { name: "description", content: "Your saved CostMart groceries and everyday essentials." }, { property: "og:title", content: "My Favourites — CostMart" }, { property: "og:description", content: "Your saved CostMart products." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: FavouritesPage,
});

function FavouritesPage() {
  const { ids, loaded } = useFavourites();
  const { lines, addProducts, setOpen } = useCart();
  const getProducts = useServerFn(getProductsByIds);
  const { data, isPending, isError, refetch } = useQuery({ queryKey: ["favourites", ids], queryFn: () => getProducts({ data: { ids } }), enabled: loaded && ids.length > 0 });
  const available = (data ?? []).filter((p) => p.stock > (lines.find((l) => l.productId === p.id)?.quantity ?? 0));
  const addAll = () => {
    addProducts(available.map((product) => ({ product, quantity: Math.min(product.stock, (lines.find((l) => l.productId === product.id)?.quantity ?? 0) + 1) })));
    toast.success("Available favourites added to basket");
    setOpen(true);
  };
  return <div className="mx-auto max-w-7xl px-4 pt-8"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-extrabold">My Favourites</h1>{available.length > 0 && <Button onClick={addAll}><ShoppingCart />Add available items</Button>}</div>
    {!loaded || (ids.length > 0 && isPending) ? <CatalogueLoading /> : isError ? <div className="py-16 text-center"><p>Couldn't load your favourites.</p><Button className="mt-4" onClick={() => refetch()}>Try again</Button></div> : !ids.length || !data?.length ? <div className="py-20 text-center"><Heart className="mx-auto h-12 w-12 text-brand-red" /><h2 className="mt-4 text-lg font-bold">No favourites yet</h2><Button asChild className="mt-5"><Link to="/categories">Browse departments</Link></Button></div> : <ProductCollection products={data} departments />}
  </div>;
}