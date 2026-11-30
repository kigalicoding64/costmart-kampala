import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DEVELOPER_EMAIL } from "@/lib/customer-errors";

export function CatalogueLoading() {
  return <div aria-label="Loading products" className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <div key={i} className="motion-safe:animate-pulse"><div className="aspect-square rounded-lg bg-secondary" /><div className="mt-3 h-4 w-3/4 rounded bg-secondary" /><div className="mt-2 h-4 w-1/2 rounded bg-secondary" /></div>)}</div>;
}

export function CatalogueError({ reset }: { reset: () => void }) {
  return <div className="px-4 py-16 text-center"><h1 className="text-xl font-bold">This couldn't load</h1><p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">Please try again or contact the developer at <a className="break-all text-primary underline" href={`mailto:${DEVELOPER_EMAIL}`}>{DEVELOPER_EMAIL}</a> to enable the required permission.</p><div className="mt-5 flex flex-wrap justify-center gap-3"><Button onClick={reset}>Try again</Button><Button asChild variant="outline"><Link to="/">Back to shop</Link></Button></div></div>;
}