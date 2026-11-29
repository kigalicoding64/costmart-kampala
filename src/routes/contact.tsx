import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Navigation, Phone, Store } from "lucide-react";
import { STORE } from "@/lib/store";
import { Button } from "@/components/ui/button";

const locationQuery = encodeURIComponent("CostMart Supermarket, Opposite Gaddafi National Mosque, Old Kampala, Uganda");
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Visit & Contact CostMart — Old Kampala" }, { name: "description", content: "Visit CostMart Supermarket opposite Gaddafi National Mosque in Old Kampala. Open daily 7 AM–11 PM. Call +256 777 680 245." }, { property: "og:title", content: "Visit & Contact CostMart Supermarket" }, { property: "og:description", content: "Find CostMart, Old Kampala. Store hours, directions, delivery and pickup enquiries." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ContactPage,
});
function ContactPage() {
  return <div className="mx-auto max-w-7xl px-4 pt-8"><h1 className="text-2xl font-extrabold md:text-3xl">Visit CostMart Supermarket</h1><div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"><div className="space-y-6">
    <div className="flex gap-3"><MapPin className="h-6 w-6 shrink-0 text-brand-red" /><div><h2 className="font-bold">Old Kampala</h2><p className="mt-1 text-sm text-muted-foreground">{STORE.address}</p></div></div>
    <div className="flex gap-3"><Clock className="h-6 w-6 shrink-0 text-primary" /><div><h2 className="font-bold">Open every day</h2><p className="mt-1 text-sm text-muted-foreground">Monday–Sunday · 7:00 AM – 11:00 PM</p></div></div>
    <div className="flex gap-3"><Store className="h-6 w-6 shrink-0 text-primary" /><div><h2 className="font-bold">Free in-store pickup</h2><p className="mt-1 text-sm text-muted-foreground">Ready in 30 mins at CostMart Old Kampala, opposite Gaddafi Mosque.</p></div></div>
    <div className="flex flex-wrap gap-3"><Button asChild><a href={`https://www.google.com/maps/search/?api=1&query=${locationQuery}`} target="_blank" rel="noreferrer"><Navigation />Get directions</a></Button><Button asChild variant="outline"><a href={STORE.phoneHref}><Phone />Call us</a></Button><Button asChild variant="outline"><a href={STORE.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle />WhatsApp</a></Button></div>
    <div className="border-t border-border pt-5 text-sm"><p className="font-semibold">Customer enquiries</p><a className="mt-2 block text-primary" href={STORE.phoneHref}>{STORE.phone}</a><a className="mt-1 block text-primary" href={STORE.whatsappHref} target="_blank" rel="noreferrer">WhatsApp {STORE.whatsapp}</a></div>
  </div><iframe title="CostMart Old Kampala location search" src={`https://www.google.com/maps?q=${locationQuery}&output=embed`} className="h-[360px] w-full rounded-lg border border-border md:h-[440px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></div>;
}