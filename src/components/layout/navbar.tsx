import { Search, Menu } from 'lucide-react';
import { Link } from 'wouter';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CATEGORIES } from '@/data/gadgets';

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
}

export function Navbar({ searchQuery = '', onSearchChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-xl font-bold text-primary mb-4" data-testid="link-mobile-logo">
                  ShopEazy
                </Link>
                {CATEGORIES.slice(1).map((category) => (
                  <Link 
                    key={category}
                    href={`/?category=${encodeURIComponent(category)}`}
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    {category}
                  </Link>
                ))}
                <Link
                  href="/admin"
                  className="text-lg font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Admin Panel
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <span className="text-2xl font-black tracking-tight text-primary">
              Shop<span className="text-foreground">Eazy</span>
            </span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end md:justify-center px-4 max-w-xl">
          {onSearchChange !== undefined && (
            <div className="relative w-full hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search gadgets, brands, or categories..."
                className="w-full bg-muted/50 border-none pl-9 focus-visible:ring-1 focus-visible:ring-primary h-10 rounded-full"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                data-testid="input-global-search"
              />
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link href="/admin">Admin</Link>
          </Button>
        </div>
      </div>
      
      {/* Mobile Search Bar */}
      {onSearchChange !== undefined && (
        <div className="px-4 pb-3 md:hidden">
           <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search gadgets..."
                className="w-full bg-muted/50 border-none pl-9 focus-visible:ring-1 focus-visible:ring-primary h-10 rounded-full"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                data-testid="input-mobile-search"
              />
            </div>
        </div>
      )}
    </header>
  );
}
