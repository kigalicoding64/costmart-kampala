import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock3, MapPin, Pause, Play, Store, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { ShopImage } from "@/components/shop/ShopImage";

const slides = [
  { label: "Groceries & bakery", title: "CostMart Supermarket", text: "Fresh groceries & everyday essentials, from Old Kampala to your door.", image: "/images/hero.webp", alt: "Bread, matooke and fresh vegetables", cta: "Shop groceries", slug: "groceries" },
  { label: "Offers & essentials", title: "More for your everyday.", text: "Explore current offers on groceries, household essentials and more.", image: "/images/staples.webp", alt: "A selection of grocery staples", cta: "Explore offers", slug: null },
  { label: "Kitchen & home", title: "Good things for your kitchen.", text: "Discover cookware, kettles and everyday kitchen essentials.", image: "/images/pots.webp", alt: "Cookware pots with glass lids", cta: "Shop kitchenware", slug: "kitchenware" },
  { label: "Kids & baby", title: "Little finds. Big smiles.", text: "Browse toys, baby care and family essentials, all in one place.", image: "/images/rideon.webp", alt: "Red children's ride-on toy car", cta: "Shop kids & baby", slug: "toys" },
] as const;

export function HomeCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    const stop = () => setPaused(true);
    update();
    api.on("select", update).on("reInit", update).on("pointerDown", stop);
    return () => { api.off("select", update).off("reInit", update).off("pointerDown", stop); };
  }, [api]);

  useEffect(() => {
    if (!api || paused || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [api, paused, hovered, focused, reducedMotion, selected]);

  const goTo = (index: number) => { setPaused(true); api?.scrollTo(index, reducedMotion); };

  return (
    <section aria-label="CostMart promotions" className="pt-3 md:pt-5">
      <Carousel
        opts={{ loop: true }} setApi={setApi}
        className="home-carousel overflow-hidden"
        aria-label="Featured departments"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      >
        <CarouselContent className="ml-0" aria-live={paused || reducedMotion ? "polite" : "off"}>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.label} className="pl-0" aria-label={`${index + 1} of ${slides.length}: ${slide.label}`} aria-hidden={selected !== index} inert={selected !== index}>
              <div className="home-slide relative isolate">
                <ShopImage src={slide.image} alt={slide.alt} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} className={`home-slide-photo absolute inset-0 h-full w-full ${index === 0 ? "object-cover" : "object-contain"}`} />
                <div className="home-slide-scrim absolute inset-0" />
                <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 pb-12 sm:px-10 lg:px-16">
                  <div className="home-slide-copy">
                    <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase"><span className="h-1.5 w-1.5 rounded-full bg-brand-red" />{slide.label}</p>
                    {index === 0 ? <h1 className="home-slide-title">{slide.title}</h1> : <h2 className="home-slide-title">{slide.title}</h2>}
                    <p className="mb-5 mt-3 max-w-sm text-sm leading-relaxed text-promo-foreground/85 sm:text-base">{slide.text}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button asChild className="h-10 px-4 font-bold sm:h-11 sm:px-5">
                        {slide.slug ? <Link to="/category/$slug" params={{ slug: slide.slug }}>{slide.cta}<ArrowRight /></Link> : <Link to="/deals">{slide.cta}<ArrowRight /></Link>}
                      </Button>
                      {index === 0 && <Button asChild variant="outline" className="h-10 border-promo-foreground/40 bg-transparent px-4 text-promo-foreground hover:bg-promo-foreground/10 hover:text-promo-foreground sm:h-11"><Link to="/category/$slug" params={{ slug: "bakery" }}>Shop bakery</Link></Button>}
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute inset-x-0 bottom-3 mx-auto flex max-w-7xl items-center justify-between px-5 text-promo-foreground sm:px-10 lg:px-16">
          <div className="flex items-center" role="group" aria-label="Choose promotion">
            {slides.map((slide, index) => <Button key={slide.label} variant="ghost" size="icon" aria-label={`Show ${slide.label}`} aria-pressed={selected === index} title={slide.label} onClick={() => goTo(index)} className="h-9 w-8 hover:bg-promo-foreground/10"><span className={`h-1.5 rounded-full bg-promo-foreground transition-all motion-reduce:transition-none ${selected === index ? "w-6" : "w-1.5 opacity-40"}`} /></Button>)}
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-2 text-xs tabular-nums">0{selected + 1} / 04</span>
            {!reducedMotion && <Button variant="ghost" size="icon" aria-label={paused ? "Play promotions" : "Pause promotions"} title={paused ? "Play promotions" : "Pause promotions"} onClick={() => setPaused(!paused)} className="h-9 w-9 text-promo-foreground hover:bg-promo-foreground/10 hover:text-promo-foreground">{paused ? <Play /> : <Pause />}</Button>}
            <Button variant="ghost" size="icon" aria-label="Previous promotion" title="Previous promotion" onClick={() => { setPaused(true); api?.scrollPrev(reducedMotion); }} className="h-9 w-9 text-promo-foreground hover:bg-promo-foreground/10 hover:text-promo-foreground"><ArrowLeft /></Button>
            <Button variant="ghost" size="icon" aria-label="Next promotion" title="Next promotion" onClick={() => { setPaused(true); api?.scrollNext(reducedMotion); }} className="h-9 w-9 text-promo-foreground hover:bg-promo-foreground/10 hover:text-promo-foreground"><ArrowRight /></Button>
          </div>
        </div>
      </Carousel>
      <div className="border-b border-border bg-muted">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-4 text-xs font-semibold sm:justify-between sm:text-sm">
          {[{ icon: Truck, text: "Kampala delivery" }, { icon: Store, text: "Free store pickup" }, { icon: MapPin, text: "Old Kampala" }, { icon: Clock3, text: "Open daily · 7 AM–11 PM" }].map(({ icon: Icon, text }) => <span key={text} className="flex shrink-0 items-center gap-2"><Icon className="h-4 w-4 text-primary" />{text}</span>)}
        </div>
      </div>
    </section>
  );
}