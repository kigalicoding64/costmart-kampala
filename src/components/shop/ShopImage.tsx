import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";
import { imagePath } from "@/lib/images";

export function ShopImage({ src, alt = "", className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const path = imagePath(src);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [path]);
  if (!path || failed) return <span role="img" aria-label={alt || "Photo unavailable"} className={`flex items-center justify-center bg-muted text-muted-foreground ${className ?? ""}`}><ImageOff className="h-8 w-8" /></span>;
  return <img {...props} src={path} alt={alt} className={className} onError={() => setFailed(true)} />;
}