import React from 'react';
import { Link } from 'wouter';
import { Star, Smartphone, Laptop, Headphones, Watch, Gamepad2, Home, Camera, Tablet, Wrench } from 'lucide-react';
import type { Gadget } from '@/data/gadgets';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Smartphones: <Smartphone className="h-12 w-12 opacity-50" />,
  Laptops: <Laptop className="h-12 w-12 opacity-50" />,
  Audio: <Headphones className="h-12 w-12 opacity-50" />,
  Wearables: <Watch className="h-12 w-12 opacity-50" />,
  Gaming: <Gamepad2 className="h-12 w-12 opacity-50" />,
  "Smart Home": <Home className="h-12 w-12 opacity-50" />,
  Cameras: <Camera className="h-12 w-12 opacity-50" />,
  Tablets: <Tablet className="h-12 w-12 opacity-50" />,
  Tools: <Wrench className="h-12 w-12 opacity-50" />,
};

interface GadgetCardProps {
  gadget: Gadget;
}

export function GadgetCard({ gadget }: GadgetCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all hover:shadow-lg border-border/40 bg-card hover:border-primary/30" data-testid={`card-product-${gadget.id}`}>
      <Link href={`/product/${gadget.id}`} className="cursor-pointer">
        <div 
          className="relative aspect-square w-full flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: gadget.imageColor }}
        >
          {CATEGORY_ICONS[gadget.category]}
          
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {gadget.isNew && (
              <Badge variant="default" className="bg-primary text-primary-foreground font-semibold">New</Badge>
            )}
            {!gadget.inStock && (
              <Badge variant="destructive" className="font-semibold">Out of Stock</Badge>
            )}
            {gadget.originalPrice && (
              <Badge variant="secondary" className="bg-orange-500 text-white border-none font-semibold">Sale</Badge>
            )}
          </div>
           {gadget.imageUrl ? (
              <img
                src={gadget.imageUrl}
                alt={gadget.name}
                className="h-full w-full object-contain p-6"
              />
            ) : (
              CATEGORY_ICONS[gadget.category] ?? (
                <div className="text-6xl font-black tracking-[0.3em] text-white/10 uppercase">
                  {gadget.category}
                </div>
              )
            )}
        </div>
      </Link>

      <CardHeader className="p-4 pb-2 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{gadget.brand}</span>
          <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
            <Star className="h-3 w-3 fill-primary text-primary" />
            {gadget.rating} <span className="opacity-70">({gadget.reviewCount})</span>
          </span>
        </div>
        <Link href={`/product/${gadget.id}`}>
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">{gadget.name}</h3>
        </Link>
      </CardHeader>
      
      <CardContent className="p-4 pt-0 flex-grow">
        <div className="flex items-end gap-2 mt-2">
          <span className="text-xl font-bold tracking-tight">₹{gadget.price.toLocaleString()}</span>
          {gadget.originalPrice && (
            <span className="text-sm text-muted-foreground line-through mb-1">
              ₹{gadget.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full font-semibold" 
          variant={gadget.inStock ? "default" : "secondary"}
          disabled={!gadget.inStock}
          asChild={gadget.inStock}
          data-testid={`button-buy-${gadget.id}`}
        >
          {gadget.inStock ? (
            <a href={gadget.buyUrl} target="_blank" rel="noopener noreferrer">
              Buy Now
            </a>
          ) : (
            <span>Out of Stock</span>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
