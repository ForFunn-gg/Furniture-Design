import { Menu, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold">FURNISH</h1>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-sm hover:underline">Living Room</a>
            <a href="#" className="text-sm hover:underline">Bedroom</a>
            <a href="#" className="text-sm hover:underline">Dining</a>
            <a href="#" className="text-sm hover:underline">Office</a>
            <a href="#" className="text-sm hover:underline">Outdoor</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
