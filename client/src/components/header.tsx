import { useState } from "react";
import { Link } from "wouter";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/hooks/use-cart";
import ShoppingCartSidebar from "./shopping-cart";
import AuthDialog from "./auth-dialog";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar */}
          <div className="border-b border-gray-200 py-2">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <div className="flex space-x-4">
                <span>Free shipping on orders over $99</span>
                <span className="hidden sm:inline">|</span>
                <span className="hidden sm:inline">24/7 Customer Support</span>
              </div>
              <div className="hidden md:flex space-x-4">
                <a href="#" className="hover:text-blue-600 transition-colors">Track Order</a>
                <Link href="/contact">
                  <a className="hover:text-blue-600 transition-colors">Help</a>
                </Link>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="hover:text-blue-600 transition-colors"
                >
                  Account
                </button>
              </div>
            </div>
          </div>

          {/* Main Header */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center" data-testid="link-home">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">TechMart</h1>
              </Link>
              
              <nav className="hidden md:flex space-x-8">
                <Link 
                  href="/" 
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                  data-testid="link-home-nav"
                >
                  Home
                </Link>
                <div className="relative group">
                  <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium flex items-center">
                    Categories
                  </button>
                </div>
                <Link href="/about">
                  <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</a>
                </Link>
                <Link href="/contact">
                  <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
                </Link>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="hidden md:flex relative">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-80 pl-4 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  data-testid="input-search"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 h-8 w-8"
                  data-testid="button-search"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>

              {/* Cart Icon */}
              <Button
                variant="ghost"
                size="sm"
                className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors cart-button"
                onClick={() => setIsCartOpen(true)}
                data-testid="button-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span 
                    className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center cart-badge"
                    data-testid="text-cart-count"
                  >
                    {itemCount}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden p-2 text-gray-700"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="space-y-4">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-4 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    data-testid="input-search-mobile"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 h-8 w-8"
                    data-testid="button-search-mobile"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
                <nav className="flex flex-col space-y-2">
                  <Link 
                    href="/" 
                    className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
                    data-testid="link-home-mobile"
                  >
                    Home
                  </Link>
                  <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Categories</a>
                  <Link href="/about">
                    <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">About</a>
                  </Link>
                  <Link href="/contact">
                    <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Contact</a>
                  </Link>
                  <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Track Order</a>
                  <button 
                    onClick={() => setIsAuthOpen(true)}
                    className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2 text-left"
                  >
                    Account
                  </button>
                </nav>
              </div>
            </div>
          )}
        </div>
      </header>

      <ShoppingCartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <AuthDialog isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}
