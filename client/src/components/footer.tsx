import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white mt-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4" data-testid="text-footer-brand">TechMart</h3>
            <p className="text-gray-300 mb-4" data-testid="text-footer-description">
              Your premier destination for the latest technology and electronics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-youtube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-shop-title">Shop</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-smartphones">Smartphones</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-laptops">Laptops</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-audio">Audio</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-accessories">Accessories</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-gaming">Gaming</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-support-title">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-customer-service">Customer Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-return-policy">Return Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-shipping-info">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-size-guide">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-track-order">Track Order</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-newsletter-title">Newsletter</h4>
            <p className="text-gray-300 mb-4" data-testid="text-newsletter-description">
              Subscribe to get updates on new products and exclusive offers.
            </p>
            <div className="flex">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-r-none border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-accent"
                data-testid="input-newsletter"
              />
              <Button
                className="bg-accent hover:bg-amber-600 rounded-l-none"
                data-testid="button-subscribe"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300" data-testid="text-copyright">
            &copy; 2024 TechMart. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm" data-testid="link-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm" data-testid="link-terms">
              Terms of Service
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm" data-testid="link-cookies">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
