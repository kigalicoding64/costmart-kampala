import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { getProductsByIds } from "@/lib/catalog.functions";
import { planReorder } from "@/lib/shopping";
import { CUSTOMER_ERROR_MESSAGE } from "@/lib/customer-errors";

export function ReorderButton({ items }: { items: { product_id: string | null; quantity: number }[] }) {
  const [busy, setBusy] = useState(false);
  const getProducts = useServerFn(getProductsByIds);
  const { lines, addProducts, setOpen } = useCart();
  const reorder = async () => {
    setBusy(true);
    try {
      const ids = [...new Set(items.flatMap((it) => it.product_id ? [it.product_id] : []))];
      const products = await getProducts({ data: { ids } });
      const quantities = Object.fromEntries(lines.map((l) => [l.productId, l.quantity]));
      const result = planReorder(items, products, quantities);
      if (!result.lines.length) { toast.error("These items are unavailable or your basket already has the available stock."); return; }
      addProducts(result.lines);
      toast.success(result.adjusted ? "Added available items at today's prices; some quantities were adjusted." : "Items added at today's prices.");
      setOpen(true);
    } catch { toast.error(CUSTOMER_ERROR_MESSAGE); }
    finally { setBusy(false); }
  };
  return <Button type="button" variant="outline" disabled={busy} onClick={reorder}>{busy ? <Loader2 className="animate-spin" /> : <RotateCcw />}Reorder items</Button>;
}