import { Link } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { DEPARTMENTS } from "@/lib/departments";
import { STORE } from "@/lib/store";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-foreground pb-20 text-background md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold"><span className="text-brand-red">COST</span><span className="text-primary">MART</span> <span className="text-sm font-semibold">SUPERMARKET</span></p>
          <p className="mt-3 text-sm opacity-70">Fresh Groceries & Everyday Essentials for Kampala.</p>
        </div>
        <div>
          <p className="mb-3 font-semibold">Departments</p>
          <ul className="space-y-1.5 text-sm opacity-80">
            {DEPARTMENTS.map((d) => <li key={d.slug}><Link to="/category/$slug" params={{ slug: d.slug }} className="hover:text-primary">{d.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold">Visit us</p>
          <ul className="space-y-2 text-sm opacity-80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{STORE.address}</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0" />Monday to Sunday, 7:00 AM – 11:00 PM</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold">Talk to us</p>
          <ul className="space-y-2 text-sm opacity-80">
            <li><a href={STORE.phoneHref} className="flex gap-2 hover:text-primary"><Phone className="h-4 w-4" />{STORE.phone}</a></li>
            <li><a href={STORE.whatsappHref} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-primary"><MessageCircle className="h-4 w-4" />WhatsApp {STORE.whatsapp}</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-background/10 py-4 text-center text-xs opacity-60">© {new Date().getFullYear()} CostMart Supermarket, Old Kampala</p>
    </footer>
  );
}
