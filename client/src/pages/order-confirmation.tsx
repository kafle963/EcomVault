import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Check, Package, ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { type Order } from "@shared/schema";

export default function OrderConfirmation() {
  const { orderNumber } = useParams();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: order, isLoading, error } = useQuery<Order>({
    queryKey: ['/api/orders', orderNumber],
    enabled: !!orderNumber,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="text-center">
              <Skeleton className="w-16 h-16 rounded-full mx-auto mb-6" />
              <Skeleton className="w-64 h-8 mx-auto mb-4" />
              <Skeleton className="w-96 h-4 mx-auto mb-8" />
              
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i}>
                      <Skeleton className="w-24 h-4 mb-2" />
                      <Skeleton className="w-32 h-6" />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-4">
                <Skeleton className="flex-1 h-12" />
                <Skeleton className="flex-1 h-12" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="order-not-found">
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-8 h-8 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-error-title">
              Order Not Found
            </h1>
            <p className="text-gray-600 mb-6" data-testid="text-error-description">
              We couldn't find an order with the number "{orderNumber}". Please check your order number and try again.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center">
              <Button 
                onClick={() => setLocation("/")}
                data-testid="button-home"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Return Home
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.history.back()}
                data-testid="button-back"
              >
                Go Back
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="order-confirmation">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          {/* Success Icon and Message */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-6" data-testid="success-icon">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-confirmation-title">
              Order Confirmed!
            </h1>
            <p className="text-gray-600 mb-6" data-testid="text-confirmation-subtitle">
              Thank you for your purchase. Your order has been successfully placed and is being processed.
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span data-testid="text-order-details-title">Order Details</span>
                <Badge variant="secondary" data-testid="badge-order-status">
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Order Number</p>
                      <p className="font-semibold text-lg" data-testid="text-order-number">
                        {order.orderNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Estimated Delivery</p>
                      <p className="font-semibold" data-testid="text-delivery-date">
                        {order.estimatedDelivery}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="font-semibold text-lg" data-testid="text-order-amount">
                        ${order.total}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Payment Method</p>
                      <p className="font-semibold capitalize" data-testid="text-payment-method">
                        {order.paymentMethod === 'card' ? 'Credit Card' : order.paymentMethod}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle data-testid="text-shipping-title">Shipping Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium" data-testid="text-customer-name">
                  {order.customerInfo.firstName} {order.customerInfo.lastName}
                </p>
                <p className="text-gray-600" data-testid="text-customer-address">
                  {order.customerInfo.address.street}
                </p>
                <p className="text-gray-600" data-testid="text-customer-city">
                  {order.customerInfo.address.city}, {order.customerInfo.address.state} {order.customerInfo.address.zipCode}
                </p>
                <div className="pt-2">
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium" data-testid="text-customer-email">
                    {order.customerInfo.email}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium" data-testid="text-customer-phone">
                    {order.customerInfo.phone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle data-testid="text-items-title">Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 py-3 border-b last:border-b-0" data-testid={`order-item-${index}`}>
                    <img
                      src={item.imageUrl}
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded-lg"
                      data-testid={`img-item-${index}`}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium" data-testid={`text-item-name-${index}`}>
                        {item.productName}
                      </h4>
                      <p className="text-sm text-gray-600" data-testid={`text-item-quantity-${index}`}>
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold" data-testid={`text-item-price-${index}`}>
                        ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="border-t pt-4 mt-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span data-testid="text-summary-subtotal">${order.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping:</span>
                    <span className="text-success" data-testid="text-summary-shipping">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax:</span>
                    <span data-testid="text-summary-tax">${order.tax}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total:</span>
                    <span data-testid="text-summary-total">${order.total}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <Button 
              size="lg"
              className="flex-1 bg-primary hover:bg-blue-700 text-white font-semibold"
              onClick={() => {
                // In a real app, this would link to a tracking page
                window.open(`/track-order/${order.orderNumber}`, '_blank');
              }}
              data-testid="button-track-order"
            >
              <Package className="w-4 h-4 mr-2" />
              Track Your Order
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="flex-1 border-gray-300 text-gray-700 hover:border-primary transition-colors"
              onClick={() => setLocation("/")}
              data-testid="button-continue-shopping"
            >
              Continue Shopping
            </Button>
          </div>

          {/* Additional Information */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2" data-testid="text-next-steps-title">
              What happens next?
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li data-testid="text-step-1">
                • You'll receive an email confirmation shortly
              </li>
              <li data-testid="text-step-2">
                • We'll send shipping updates to your email
              </li>
              <li data-testid="text-step-3">
                • Your items will be delivered by {order.estimatedDelivery}
              </li>
              <li data-testid="text-step-4">
                • Contact us anytime if you have questions
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
