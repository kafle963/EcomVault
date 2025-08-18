import { useState } from "react";
import { Link } from "wouter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";
import ProductGrid from "@/components/product-grid";
import Footer from "@/components/footer";
import { type ProductFilters } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [filters, setFilters] = useState<ProductFilters>({
    category: undefined,
    brand: undefined,
    priceRange: undefined,
    sortBy: 'recommended',
    searchQuery: undefined,
  });

  const heroImages = [
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600"
  ];

  // Auto-slide effect
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);
  const updateFilter = (key: keyof ProductFilters, value: string | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === '' || value === 'all' ? undefined : value,
    }));
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setFilters(prev => ({
      ...prev,
      searchQuery: query || undefined,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      {/* Hero Section */}
      <section className="relative hero-gradient text-white overflow-hidden" data-testid="hero-section">
        {/* Background Images */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-30' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Hero slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/80 to-pink-900/80"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-hero-title">
                Discover Premium Tech at Unbeatable Prices
              </h2>
              <p className="text-xl mb-8 text-white/90" data-testid="text-hero-subtitle">
                Shop the latest gadgets, electronics, and accessories with free shipping and 30-day returns.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button 
                  size="lg"
                  className="btn-accent"
                  data-testid="button-shop-now"
                >
                  Shop Now
                </Button>
                <Button 
                  size="lg"
                  className="btn-secondary bg-white/10 border-2 border-white text-white hover:bg-white hover:text-gray-900"
                  data-testid="button-view-deals"
                >
                  View Deals
                </Button>
              </div>
            </div>
            <div className="hidden md:block relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-4">Featured This Week</h3>
                <ul className="space-y-2 text-white/90">
                  <li>✨ iPhone 15 Pro - Up to $200 off</li>
                  <li>🎧 Premium Audio - 30% discount</li>
                  <li>💻 MacBook Pro - Student pricing</li>
                  <li>🎮 Gaming Gear - Buy 2 Get 1 Free</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Slide Indicators */}
          <div className="relative z-10 flex justify-center mt-8 space-x-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Filters */}
      <section className="bg-white border-b" data-testid="filters-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center space-x-6">
              <h3 className="text-lg font-semibold text-gray-900" data-testid="text-filter-title">
                Filter Products
              </h3>
              
              <Select value={filters.category || 'all'} onValueChange={(value) => updateFilter('category', value)}>
                <SelectTrigger className="w-[180px]" data-testid="select-category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Smartphones">Smartphones</SelectItem>
                  <SelectItem value="Laptops">Laptops</SelectItem>
                  <SelectItem value="Audio">Audio</SelectItem>
                  <SelectItem value="Wearables">Wearables</SelectItem>
                  <SelectItem value="Gaming">Gaming</SelectItem>
                  <SelectItem value="Tablets">Tablets</SelectItem>
                  <SelectItem value="Smart Home">Smart Home</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filters.priceRange || 'all'} onValueChange={(value) => updateFilter('priceRange', value)}>
                <SelectTrigger className="w-[180px]" data-testid="select-price">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Price Range</SelectItem>
                  <SelectItem value="Under $50">Under $50</SelectItem>
                  <SelectItem value="$50 - $200">$50 - $200</SelectItem>
                  <SelectItem value="$200 - $500">$200 - $500</SelectItem>
                  <SelectItem value="$500+">$500+</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filters.brand || 'all'} onValueChange={(value) => updateFilter('brand', value)}>
                <SelectTrigger className="w-[180px]" data-testid="select-brand">
                  <SelectValue placeholder="Brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Brand</SelectItem>
                  <SelectItem value="Apple">Apple</SelectItem>
                  <SelectItem value="Samsung">Samsung</SelectItem>
                  <SelectItem value="Sony">Sony</SelectItem>
                  <SelectItem value="Amazon">Amazon</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Sort by:</span>
              <Select 
                value={filters.sortBy || 'recommended'} 
                onValueChange={(value) => updateFilter('sortBy', value as ProductFilters['sortBy'])}
              >
                <SelectTrigger className="w-[180px] focus:ring-2 focus:ring-blue-500 focus:border-transparent" data-testid="select-sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recommended</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="rating">Best Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="products-section">
        <ProductGrid filters={filters} />
      </section>

      <Footer />
    </div>
  );
}
