import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Navbar } from '@/components/layout/navbar';
import { GadgetCard } from '@/components/gadget-card';
import { GADGETS, CATEGORIES, BRANDS } from '@/data/gadgets';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronRight, ChevronLeft, PackageX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ITEMS_PER_PAGE = 12;

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export default function Home() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [page, setPage] = useState(1);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);

    const params = new URLSearchParams(window.location.search);
    if (cat === 'All') params.delete('category');
    else params.set('category', cat);

    const nextSearch = params.toString();
    setLocation(nextSearch ? `/?${nextSearch}` : '/');
  };

  // Sync category from URL on navigation changes
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryFromUrl = params.get('category');

    if (categoryFromUrl && CATEGORIES.includes(categoryFromUrl as (typeof CATEGORIES)[number])) {
      setSelectedCategory(categoryFromUrl);
    } else {
      setSelectedCategory('All');
    }
  }, [location]);

  // Reset page on filter changes
  React.useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedCategory, priceRange, selectedBrands, minRating, inStockOnly, sortBy]);

  const toggleBrand = (brand: string) => {
    const next = new Set(selectedBrands);
    if (next.has(brand)) next.delete(brand);
    else next.add(brand);
    setSelectedBrands(next);
  };

  const filteredAndSortedGadgets = useMemo(() => {
    let result = [...GADGETS];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(g => 
        g.name.toLowerCase().includes(q) || 
        g.brand.toLowerCase().includes(q) || 
        g.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter(g => g.category === selectedCategory);
    }

    // Price
    result = result.filter(g => g.price >= priceRange[0] && g.price <= priceRange[1]);

    // Brands
    if (selectedBrands.size > 0) {
      result = result.filter(g => selectedBrands.has(g.brand));
    }

    // Rating
    if (minRating > 0) {
      result = result.filter(g => g.rating >= minRating);
    }

    // In Stock
    if (inStockOnly) {
      result = result.filter(g => g.inStock);
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'relevance':
      default:
        // Keep original order
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, priceRange, selectedBrands, minRating, inStockOnly, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedGadgets.length / ITEMS_PER_PAGE);
  const currentGadgets = filteredAndSortedGadgets.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const FilterPanelContent = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-semibold mb-4 text-lg">Price Range</h3>
        <Slider
          value={[priceRange[1]]}
          max={5000}
          step={50}
          onValueChange={([val]) => setPriceRange([0, val])}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>₹0</span>
          <span>₹{priceRange[1]}</span>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Brand</h3>
        <ScrollArea className="h-[200px] pr-4">
          <div className="space-y-3">
            {BRANDS.map(brand => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox 
                  id={`brand-${brand}`} 
                  checked={selectedBrands.has(brand)}
                  onCheckedChange={() => toggleBrand(brand)}
                />
                <Label htmlFor={`brand-${brand}`} className="text-sm font-medium leading-none cursor-pointer">
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Minimum Rating</h3>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map(rating => (
            <Button
              key={rating}
              variant={minRating === rating ? "default" : "outline"}
              size="sm"
              onClick={() => setMinRating(rating)}
              className="flex-1"
            >
              {rating === 0 ? 'All' : `${rating}+`}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch 
          id="in-stock" 
          checked={inStockOnly}
          onCheckedChange={setInStockOnly}
        />
        <Label htmlFor="in-stock" className="font-medium text-lg cursor-pointer">In Stock Only</Label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Categories Mobile & Desktop */}
        <div className="mb-8">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-2 p-1">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "secondary"}
                  className="rounded-full px-6"
                  onClick={() => handleCategorySelect(cat)}
                  data-testid={`tab-category-${cat}`}
                >
                  {cat}
                </Button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-[280px] shrink-0 sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto pr-6">
            <h2 className="font-bold text-2xl mb-6">Filters</h2>
            <FilterPanelContent />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                {/* Mobile Filter Trigger */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden" data-testid="button-filters">
                      <SlidersHorizontal className="mr-2 h-4 w-4" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                    <SheetHeader className="mb-6">
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <FilterPanelContent />
                  </SheetContent>
                </Sheet>
                
                <p className="text-muted-foreground font-medium" data-testid="text-result-count">
                  {filteredAndSortedGadgets.length} results found
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Label className="whitespace-nowrap">Sort by:</Label>
                <Select value={sortBy} onValueChange={(val) => setSortBy(val as SortOption)}>
                  <SelectTrigger className="w-[180px]" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="newest">Newest Arrivals</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {currentGadgets.length > 0 ? (
              <>
                <motion.div 
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6"
                >
                  <AnimatePresence mode="popLayout">
                    {currentGadgets.map(gadget => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        key={gadget.id}
                      >
                        <GadgetCard gadget={gadget} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {totalPages > 1 && (
                  <div className="mt-12 flex items-center justify-between border-t border-border/50 pt-6">
                    <p className="text-sm text-muted-foreground">
                      Showing <span className="font-medium text-foreground">{(page - 1) * ITEMS_PER_PAGE + 1}</span> to{' '}
                      <span className="font-medium text-foreground">
                        {Math.min(page * ITEMS_PER_PAGE, filteredAndSortedGadgets.length)}
                      </span>{' '}
                      of <span className="font-medium text-foreground">{filteredAndSortedGadgets.length}</span> results
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        data-testid="button-prev-page"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        data-testid="button-next-page"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center" data-testid="empty-state">
                <div className="bg-muted p-6 rounded-full mb-6">
                  <PackageX className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">No gadgets found</h3>
                <p className="text-muted-foreground max-w-[400px]">
                  We couldn't find anything matching your current filters. Try adjusting your search or clearing some filters.
                </p>
                <Button 
                  variant="outline" 
                  className="mt-6"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setPriceRange([0, 5000]);
                    setSelectedBrands(new Set());
                    setMinRating(0);
                    setInStockOnly(false);
                    setLocation('/');
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
