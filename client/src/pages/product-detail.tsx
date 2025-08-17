import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Star, Heart, Minus, Plus, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { type Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedStorage, setSelectedStorage] = useState("128GB");
  const [selectedColor, setSelectedColor] = useState("Space Black");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ['/api/products', id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="w-32 h-8 mb-6" />
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <Skeleton className="w-full h-96 rounded-xl mb-4" />
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-lg" />
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <Skeleton className="w-3/4 h-8" />
              <Skeleton className="w-32 h-6" />
              <Skeleton className="w-1/2 h-10" />
              <Skeleton className="w-full h-24" />
              <Skeleton className="w-full h-48" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <Link href="/">
              <Button>Return Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const selectedOptions = {
      storage: selectedStorage,
      color: selectedColor,
    };

    addToCart(product.id, quantity, selectedOptions);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} has been added to your cart.`,
    });
  };

  const renderStars = (rating: string) => {
    const numRating = parseFloat(rating);
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-5 h-5 ${
            i <= Math.floor(numRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
        />
      );
    }
    return stars;
  };

  const hasDiscount = product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price);
  const discountPercentage = hasDiscount 
    ? Math.round(((parseFloat(product.originalPrice!) - parseFloat(product.price)) / parseFloat(product.originalPrice!)) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="product-detail">
        <Link href="/">
          <Button variant="ghost" className="mb-6" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </Link>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Product Images */}
            <div>
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full rounded-xl mb-4"
                data-testid="img-product-main"
              />
              <div className="grid grid-cols-4 gap-2">
                {product.gallery?.slice(0, 4).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="rounded-lg border cursor-pointer hover:border-primary transition-colors"
                    data-testid={`img-gallery-${index}`}
                  />
                )) || Array.from({ length: 4 }).map((_, index) => (
                  <img
                    key={index}
                    src={product.imageUrl}
                    alt={`${product.name} view ${index + 1}`}
                    className="rounded-lg border cursor-pointer hover:border-primary transition-colors"
                    data-testid={`img-gallery-${index}`}
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-2xl font-bold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>

              <div className="flex items-center mb-4">
                <div className="flex mr-2">
                  {renderStars(product.rating || "0")}
                </div>
                <span className="text-gray-600" data-testid="text-reviews">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="mb-6">
                <span className="text-3xl font-bold text-gray-900" data-testid="text-price">
                  ${product.price}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-lg text-gray-500 line-through ml-2" data-testid="text-original-price">
                      ${product.originalPrice}
                    </span>
                    <Badge className="bg-success text-white ml-2" data-testid="badge-discount">
                      {discountPercentage}% OFF
                    </Badge>
                  </>
                )}
              </div>

              <p className="text-gray-600 mb-6" data-testid="text-description">
                {product.description}
              </p>

              {/* Product Options */}
              {product.category === "Smartphones" && (
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Storage</label>
                    <div className="flex space-x-2">
                      {["128GB", "256GB", "512GB"].map((storage) => (
                        <Button
                          key={storage}
                          variant={selectedStorage === storage ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedStorage(storage)}
                          data-testid={`button-storage-${storage}`}
                        >
                          {storage}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <div className="flex space-x-2">
                      {[
                        { name: "Space Black", class: "bg-gray-800" },
                        { name: "Blue", class: "bg-blue-600" },
                        { name: "Natural", class: "bg-amber-100" },
                        { name: "Purple", class: "bg-purple-200" },
                      ].map((color) => (
                        <button
                          key={color.name}
                          className={`w-8 h-8 rounded-full border-2 ${color.class} ${
                            selectedColor === color.name ? 'border-primary' : 'border-gray-300'
                          }`}
                          onClick={() => setSelectedColor(color.name)}
                          data-testid={`button-color-${color.name.toLowerCase().replace(' ', '-')}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Quantity and Add to Cart */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center" data-testid="text-quantity">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
                
                {product.stockQuantity > 0 ? (
                  <Button
                    size="lg"
                    className="flex-1 bg-primary hover:bg-blue-700 text-white font-semibold"
                    onClick={handleAddToCart}
                    data-testid="button-add-to-cart"
                  >
                    Add to Cart - ${(parseFloat(product.price) * quantity).toFixed(2)}
                  </Button>
                ) : (
                  <Button size="lg" className="flex-1" disabled data-testid="button-out-of-stock">
                    Out of Stock
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="lg"
                  data-testid="button-wishlist"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              {/* Stock status */}
              {product.stockQuantity <= 10 && product.stockQuantity > 0 && (
                <div className="mb-6">
                  <Badge variant="destructive" data-testid="badge-low-stock">
                    Only {product.stockQuantity} left in stock
                  </Badge>
                </div>
              )}
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="border-t p-6">
            <Tabs defaultValue="features" className="w-full" data-testid="product-tabs">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="features" data-testid="tab-features">Key Features</TabsTrigger>
                <TabsTrigger value="specs" data-testid="tab-specs">Specifications</TabsTrigger>
                <TabsTrigger value="shipping" data-testid="tab-shipping">Shipping & Returns</TabsTrigger>
              </TabsList>
              
              <TabsContent value="features" className="mt-4" data-testid="content-features">
                <ul className="space-y-2 text-sm text-gray-600">
                  {product.features?.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-success mr-2" />
                      {feature}
                    </li>
                  )) || (
                    <li className="text-gray-500">No features available</li>
                  )}
                </ul>
              </TabsContent>
              
              <TabsContent value="specs" className="mt-4" data-testid="content-specs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {product.specifications && Object.keys(product.specifications).length > 0 ? (
                    Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between border-b pb-2">
                        <span className="font-medium text-gray-700">{key}:</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-500">No specifications available</div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="shipping" className="mt-4" data-testid="content-shipping">
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Free shipping on orders over $99
                  </div>
                  <div className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    30-day return policy
                  </div>
                  <div className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    1-year manufacturer warranty
                  </div>
                  <div className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Secure packaging and fast delivery
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
