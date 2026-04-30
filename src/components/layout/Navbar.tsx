import { TrendingUp, TrendingDown, Globe, Wallet, History, Settings, Bell, Menu, X, Search, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">ForexPro</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-primary hover:text-primary/80 transition-colors">Dashboard</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Markets</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Trade</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Portfolio</a>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search pairs, news..." 
              className="pl-9 h-9 bg-muted/50 border-none focus-visible:ring-1"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden sm:flex relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
          </Button>
          <div className="flex items-center gap-2 pl-2 border-l">
            <div className="hidden sm:block text-right mr-2">
              <p className="text-xs font-semibold leading-tight">$42,560.80</p>
              <p className="text-[10px] text-green-500 leading-tight">+1.2% Today</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-muted border overflow-hidden">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/5423dcaa-bff8-4b1f-b681-e80de4a24559/analyst-avatar-a000e5ee-1777510991881.webp" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <a href="#" className="p-2 font-medium flex items-center justify-between border-b border-muted">
            Dashboard <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#" className="p-2 font-medium flex items-center justify-between border-b border-muted">
            Markets <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#" className="p-2 font-medium flex items-center justify-between border-b border-muted">
            Trade <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#" className="p-2 font-medium flex items-center justify-between">
            Portfolio <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  );
}