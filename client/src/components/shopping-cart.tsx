import { Link } from "wouter";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";

interface ShoppingCartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShoppingCartSidebar({ isOpen, onClose }: ShoppingCartSidebarProps) {
  const { cartItems, updateQuantity, removeFromCart, subtotal, tax, total, itemCount } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-96 sm:max-w-md" data-testid="cart-sidebar">
        <SheetHeader>
          <div className="flex justify-between items-center">
            <SheetTitle data-testid="text-cart-title">Shopping Cart</SheetTitle>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-cart">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-gray-600" data-testid="text-cart-item-count">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
          </p>
        </SheetHeader>

        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto py-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-8" data-testid="empty-cart">
                <div className="text-gray-500 mb-4">Your cart is empty</div>
                <Button onClick={onClose} data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const product = item.product;
                  if (!product) return null;

                  return (
                    <div key={`${product.id}-${JSON.stringify(item.selectedOptions)}`} className="flex items-center space-x-4 py-4 border-b" data-testid={`cart-item-${product.id}`}>
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                        data-testid={`img-cart-${product.id}`}
                      />
                      <div className="flex-1">
                        <h4 className="font-medium" data-testid={`text-cart-name-${product.id}`}>
                          {product.name}
                        </h4>
                        <p className="text-sm text-gray-600" data-testid={`text-cart-brand-${product.id}`}>
                          {product.brand}
                        </p>
                        <div className="flex items-center mt-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(product.id, item.quantity - 1, item.selectedOptions)}
                            data-testid={`button-decrease-${product.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="mx-3 min-w-[2rem] text-center" data-testid={`text-quantity-${product.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(product.id, item.quantity + 1, item.selectedOptions)}
                            data-testid={`button-increase-${product.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold" data-testid={`text-cart-price-${product.id}`}>
                          ${(parseFloat(product.price) * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-500 hover:text-red-700"
                          onClick={() => removeFromCart(product.id, item.selectedOptions)}
                          data-testid={`button-remove-${product.id}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="border-t pt-6 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="text-success" data-testid="text-shipping">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span data-testid="text-tax">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span data-testid="text-total">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link href="/checkout">
                  <Button 
                    className="w-full bg-primary hover:bg-blue-700 text-white"
                    onClick={onClose}
                    data-testid="button-checkout"
                  >
                    Proceed to Checkout
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={onClose}
                  data-testid="button-continue-shopping-full"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
