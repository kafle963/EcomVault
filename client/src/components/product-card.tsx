import { Link } from "wouter";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking add to cart
    e.stopPropagation();
    
    // Add animation classes
    const button = e.currentTarget as HTMLButtonElement;
    const productCard = button.closest('[data-testid^="link-product-"]');
    const cartButton = document.querySelector('.cart-button');
    
    if (productCard && cartButton) {
      // Create a clone of the product image for animation
      const productImg = productCard.querySelector('img');
      if (productImg) {
        const clone = productImg.cloneNode(true) as HTMLImageElement;
        const rect = productImg.getBoundingClientRect();
        const cartRect = cartButton.getBoundingClientRect();
        
        clone.style.position = 'fixed';
        clone.style.top = rect.top + 'px';
        clone.style.left = rect.left + 'px';
        clone.style.width = rect.width + 'px';
        clone.style.height = rect.height + 'px';
        clone.style.zIndex = '9999';
        clone.style.pointerEvents = 'none';
        clone.style.borderRadius = '8px';
        clone.classList.add('product-jump');
        
        document.body.appendChild(clone);
        
        // Remove clone after animation
        setTimeout(() => {
          document.body.removeChild(clone);
        }, 800);
      }
      
      // Animate cart button
      cartButton.classList.add('cart-animation');
      setTimeout(() => {
        cartButton.classList.remove('cart-animation');
      }, 600);
      
      // Animate cart badge
      const cartBadge = cartButton.querySelector('.cart-badge');
      if (cartBadge) {
        cartBadge.classList.add('cart-animation');
        setTimeout(() => {
          cartBadge.classList.remove('cart-animation');
        }, 600);
      }
    }
    
    addToCart(product.id, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const renderStars = (rating: string) => {
    const numRating = parseFloat(rating);
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= Math.floor(numRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
        />
      );
    }
    return stars;
  };

  const getBadge = () => {
    if (product.isBestSeller) return { text: "Best Seller", className: "bg-accent text-white" };
    if (product.isNew) return { text: "New", className: "bg-success text-white" };
    if (product.isHotDeal) return { text: "Hot Deal", className: "bg-accent text-white" };
    return null;
  };

  const badge = getBadge();
  const hasDiscount = product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price);

  return (
    <Link href={`/product/${product.id}`} data-testid={`link-product-${product.id}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group cursor-pointer">
        <div className="relative overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-product-${product.id}`}
          />
          {badge && (
            <Badge className={`absolute top-3 left-3 ${badge.className}`} data-testid={`badge-${product.id}`}>
              {badge.text}
            </Badge>
          )}
          {product.stockQuantity <= 10 && product.stockQuantity > 0 && (
            <Badge className="absolute top-3 left-3 bg-red-500 text-white" data-testid={`badge-stock-${product.id}`}>
              Limited Stock
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-3 right-3 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
          </Button>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-2" data-testid={`text-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2" data-testid={`text-description-${product.id}`}>
            {product.description}
          </p>

          <div className="flex items-center mb-3">
            <div className="flex">
              {renderStars(product.rating || "0")}
            </div>
            <span className="text-sm text-gray-600 ml-2" data-testid={`text-reviews-${product.id}`}>
              ({product.reviewCount})
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-gray-900" data-testid={`text-price-${product.id}`}>
                ${product.price}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-500 line-through ml-2" data-testid={`text-original-price-${product.id}`}>
                  ${product.originalPrice}
                </span>
              )}
            </div>
            
            {product.stockQuantity > 0 ? (
              <Button
                size="sm"
                className="btn-primary"
                onClick={handleAddToCart}
                data-testid={`button-add-cart-${product.id}`}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            ) : (
              <Badge variant="destructive" data-testid={`badge-out-stock-${product.id}`}>
                Out of Stock
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
