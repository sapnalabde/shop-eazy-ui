import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'wouter';
import { Navbar } from '@/components/layout/navbar';
import { GADGETS } from '@/data/gadgets';
import { GadgetCard } from '@/components/gadget-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Star, ExternalLink, ShieldCheck, Truck, RefreshCcw, Smartphone, Laptop, Headphones, Watch, Gamepad2, Home, Camera, Tablet, ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Smartphones: <Smartphone className="h-24 w-24 opacity-20" />,
  Laptops: <Laptop className="h-24 w-24 opacity-20" />,
  Audio: <Headphones className="h-24 w-24 opacity-20" />,
  Wearables: <Watch className="h-24 w-24 opacity-20" />,
  Gaming: <Gamepad2 className="h-24 w-24 opacity-20" />,
  "Smart Home": <Home className="h-24 w-24 opacity-20" />,
  Cameras: <Camera className="h-24 w-24 opacity-20" />,
  Tablets: <Tablet className="h-24 w-24 opacity-20" />,
  Tools: <RefreshCcw className="h-24 w-24 opacity-20" />,
};

export default function ProductDetail() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  const gadget = GADGETS.find(g => g.id === id);

  useEffect(() => {
    setActiveImage(0);
  }, [id]);
  
  if (!gadget) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const relatedProducts = GADGETS
    .filter(g => g.category === gadget.category && g.id !== gadget.id)
    .slice(0, 4);

  const galleryImages = gadget.imageUrls?.length
    ? gadget.imageUrls
    : gadget.imageUrl
      ? [gadget.imageUrl]
      : [];

  const handlePrevImage = () => {
    setActiveImage((current) => (current === 0 ? galleryImages.length - 1 : current - 1));
  };

  const handleNextImage = () => {
    setActiveImage((current) => (current === galleryImages.length - 1 ? 0 : current + 1));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-3 py-2">
        <Button variant="ghost" asChild className="mb-3 -ml-4 text-sm" data-testid="button-back">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to results
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-4">
          {/* Image Section */}
          <div className="space-y-3">
            <div 
              className="relative aspect-3/2 max-h-130 rounded-2xl flex items-center justify-center overflow-hidden border border-border/50"
              style={{ backgroundColor: gadget.imageColor }}
              data-testid={`image-product-${gadget.id}`}
            >
              <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                {gadget.isNew && (
                  <Badge className="bg-primary text-primary-foreground text-xs py-0.5 px-2">New Arrival</Badge>
                )}
                {!gadget.inStock && (
                  <Badge variant="destructive" className="text-xs py-0.5 px-2">Out of Stock</Badge>
                )}
              </div>

              {galleryImages.length > 0 ? (
                <>
                  <img
                    src={galleryImages[activeImage]}
                    alt={`${gadget.name} view ${activeImage + 1}`}
                    className="h-full w-full object-contain p-1.5 sm:p-2"
                  />

                  {galleryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 p-2 text-foreground shadow-lg ring-1 ring-border/60 transition hover:bg-background"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextImage}
                        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 p-2 text-foreground shadow-lg ring-1 ring-border/60 transition hover:bg-background"
                        aria-label="Next image"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-background/90 px-3 py-1 shadow-lg ring-1 ring-border/60">
                        {galleryImages.map((_, index) => (
                          <button
                            key={`${gadget.id}-${index}`}
                            type="button"
                            onClick={() => setActiveImage(index)}
                            className={`h-2.5 w-2.5 rounded-full transition ${index === activeImage ? 'bg-primary' : 'bg-muted-foreground/40 hover:bg-muted-foreground/70'}`}
                            aria-label={`Show image ${index + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                CATEGORY_ICONS[gadget.category] ?? (
                  <div className="text-6xl font-black tracking-[0.3em] text-white/10 uppercase">
                    {gadget.category}
                  </div>
                )
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {galleryImages.map((image, index) => (
                  <button
                    key={`${gadget.id}-thumb-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`overflow-hidden rounded-xl border p-1 transition ${index === activeImage ? 'border-primary ring-2 ring-primary/30' : 'border-border/60 hover:border-primary/70'}`}
                    aria-label={`Select image ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${gadget.name} thumbnail ${index + 1}`}
                      className="h-10 sm:h-12 w-full rounded-md object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-1 flex items-center gap-2 text-xs sm:text-sm">
              <Badge variant="outline" className="text-muted-foreground uppercase tracking-widest font-bold">
                {gadget.brand}
              </Badge>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground text-sm font-medium">{gadget.category}</span>
            </div>
            
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight mb-2" data-testid="text-product-name">
              {gadget.name}
            </h1>
            
            <div className="flex items-center gap-2 mb-3 text-xs sm:text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                <span className="font-bold text-sm">{gadget.rating}</span>
              </div>
              <span className="text-muted-foreground">({gadget.reviewCount} reviews)</span>
            </div>

            <div className="flex items-end gap-2 mb-3">
              <span className="text-2xl lg:text-3xl font-bold tracking-tighter" data-testid="text-product-price">
                ₹{gadget.price.toLocaleString()}
              </span>
              {gadget.originalPrice && (
                <span className="text-sm text-muted-foreground line-through mb-0.5">
                  ₹{gadget.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
              {gadget.description}
            </p>

            <Button 
              size="lg" 
              className="w-full md:w-auto text-sm h-10 font-bold rounded-xl mb-4" 
              disabled={!gadget.inStock}
              asChild={gadget.inStock}
              data-testid="button-buy-now"
            >
              {gadget.inStock ? (
                <a href={gadget.buyUrl} target="_blank" rel="noopener noreferrer">
                  Buy Now <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              ) : (
                <span>Currently Unavailable</span>
              )}
            </Button>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3 border-y border-border/50 mb-4 bg-muted/20 rounded-xl px-2">
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">Fast Delivery</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <RefreshCcw className="h-4 w-4 text-primary" />
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">Easy Returns</span>
              </div>
            </div>

            {/* Specs */}
            <div>
              <h3 className="text-lg font-bold mb-2">Key Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(gadget.specs).map(([key, value]) => (
                  <div key={key} className="bg-muted/50 p-2.5 rounded-xl border border-border/30">
                    <div className="text-[11px] sm:text-xs text-muted-foreground font-medium mb-1">{key}</div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground">{value}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-border/40 mt-16">
            <h2 className="text-3xl font-bold mb-8">You might also like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <GadgetCard key={product.id} gadget={product} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
