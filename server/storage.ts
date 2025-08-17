import { type Product, type InsertProduct, type Order, type InsertOrder, type ProductFilters } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(filters?: ProductFilters): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "iPhone 15 Pro",
        description: "Latest flagship smartphone with titanium design and advanced camera system",
        price: "999.00",
        originalPrice: "1199.00",
        category: "Smartphones",
        brand: "Apple",
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
          "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.8",
        reviewCount: 128,
        stockQuantity: 50,
        isBestSeller: 1,
        isNew: 0,
        isHotDeal: 0,
        features: [
          "A17 Pro chip with 6-core GPU",
          "Pro camera system with 3x telephoto",
          "Titanium design with Action Button",
          "USB-C connectivity"
        ],
        specifications: {
          "Storage": "128GB",
          "Display": "6.1-inch Super Retina XDR",
          "Camera": "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
          "Battery": "Up to 23 hours video playback"
        }
      },
      {
        id: "2",
        name: "MacBook Pro 16\"",
        description: "M3 Pro chip with 18GB RAM and 512GB SSD for professional performance",
        price: "2399.00",
        originalPrice: null,
        category: "Laptops",
        brand: "Apple",
        imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.9",
        reviewCount: 94,
        stockQuantity: 25,
        isBestSeller: 0,
        isNew: 0,
        isHotDeal: 0,
        features: [
          "M3 Pro chip with 12-core CPU",
          "18GB unified memory",
          "512GB SSD storage",
          "16.2-inch Liquid Retina XDR display"
        ],
        specifications: {
          "Processor": "Apple M3 Pro chip",
          "Memory": "18GB unified memory",
          "Storage": "512GB SSD",
          "Display": "16.2-inch Liquid Retina XDR"
        }
      },
      {
        id: "3",
        name: "Sony WH-1000XM5",
        description: "Premium noise-canceling wireless headphones with industry-leading sound quality",
        price: "399.00",
        originalPrice: "449.00",
        category: "Audio",
        brand: "Sony",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.7",
        reviewCount: 67,
        stockQuantity: 100,
        isBestSeller: 0,
        isNew: 1,
        isHotDeal: 0,
        features: [
          "Industry-leading noise canceling",
          "30-hour battery life",
          "Quick Attention mode",
          "Multipoint connection"
        ],
        specifications: {
          "Driver": "30mm dynamic",
          "Battery": "Up to 30 hours",
          "Connectivity": "Bluetooth 5.2",
          "Weight": "250g"
        }
      },
      {
        id: "4",
        name: "Apple Watch Series 9",
        description: "45mm GPS + Cellular with Sport Band and advanced health monitoring",
        price: "529.00",
        originalPrice: null,
        category: "Wearables",
        brand: "Apple",
        imageUrl: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.8",
        reviewCount: 156,
        stockQuantity: 75,
        isBestSeller: 0,
        isNew: 0,
        isHotDeal: 0,
        features: [
          "S9 SiP with Neural Engine",
          "Always-On Retina display",
          "GPS + Cellular connectivity",
          "Advanced health monitoring"
        ],
        specifications: {
          "Display": "45mm Always-On Retina",
          "Chip": "S9 SiP with Neural Engine",
          "Connectivity": "GPS + Cellular",
          "Battery": "Up to 18 hours"
        }
      },
      {
        id: "5",
        name: "PlayStation 5",
        description: "Latest gaming console with 1TB SSD and revolutionary DualSense controller",
        price: "499.00",
        originalPrice: null,
        category: "Gaming",
        brand: "Sony",
        imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.9",
        reviewCount: 342,
        stockQuantity: 5,
        isBestSeller: 0,
        isNew: 0,
        isHotDeal: 0,
        features: [
          "Ultra-high speed SSD",
          "Ray tracing support",
          "4K gaming up to 120fps",
          "3D audio technology"
        ],
        specifications: {
          "CPU": "AMD Zen 2, 8 cores",
          "GPU": "AMD RDNA 2",
          "Storage": "825GB SSD",
          "Memory": "16GB GDDR6"
        }
      },
      {
        id: "6",
        name: "iPad Pro 12.9\"",
        description: "M2 chip with 256GB storage and Apple Pencil support for creative professionals",
        price: "1199.00",
        originalPrice: null,
        category: "Tablets",
        brand: "Apple",
        imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.6",
        reviewCount: 89,
        stockQuantity: 40,
        isBestSeller: 0,
        isNew: 0,
        isHotDeal: 0,
        features: [
          "M2 chip with 8-core CPU",
          "12.9-inch Liquid Retina XDR display",
          "Apple Pencil (2nd generation) support",
          "Thunderbolt / USB 4 port"
        ],
        specifications: {
          "Chip": "Apple M2",
          "Display": "12.9-inch Liquid Retina XDR",
          "Storage": "256GB",
          "Camera": "12MP Wide + 10MP Ultra Wide"
        }
      },
      {
        id: "7",
        name: "AirPods Pro 2nd Gen",
        description: "Active noise cancellation with spatial audio and improved H2 chip",
        price: "229.00",
        originalPrice: "249.00",
        category: "Audio",
        brand: "Apple",
        imageUrl: "https://pixabay.com/get/g28c080b164a04f7c6955a827ecc79510d6f0d8344aa7dbf1ab638b1dd4205b6f95babcb644ec67bcbb4753b5f2c4903ce7d1e18f011824fab1de6a96f2044bbd_1280.jpg",
        gallery: [
          "https://pixabay.com/get/g28c080b164a04f7c6955a827ecc79510d6f0d8344aa7dbf1ab638b1dd4205b6f95babcb644ec67bcbb4753b5f2c4903ce7d1e18f011824fab1de6a96f2044bbd_1280.jpg",
        ],
        rating: "4.8",
        reviewCount: 203,
        stockQuantity: 150,
        isBestSeller: 0,
        isNew: 0,
        isHotDeal: 1,
        features: [
          "Active Noise Cancellation",
          "Spatial Audio with head tracking",
          "Up to 6 hours listening time",
          "MagSafe charging case"
        ],
        specifications: {
          "Chip": "Apple H2",
          "Battery": "Up to 6 hours (ANC on)",
          "Charging": "MagSafe and Lightning",
          "Water Resistance": "IPX4"
        }
      },
      {
        id: "8",
        name: "Echo Dot (5th Gen)",
        description: "Smart speaker with Alexa and improved audio for your smart home",
        price: "49.00",
        originalPrice: "59.00",
        category: "Smart Home",
        brand: "Amazon",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        gallery: [
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        ],
        rating: "4.4",
        reviewCount: 1234,
        stockQuantity: 200,
        isBestSeller: 0,
        isNew: 0,
        isHotDeal: 0,
        features: [
          "Voice control with Alexa",
          "Improved audio quality",
          "Smart home hub built-in",
          "Privacy controls"
        ],
        specifications: {
          "Connectivity": "Wi-Fi, Bluetooth",
          "Audio": "1.73-inch speaker",
          "Microphones": "4-microphone array",
          "Dimensions": "3.9 x 3.9 x 3.5 inches"
        }
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    let products = Array.from(this.products.values());

    if (filters) {
      if (filters.category && filters.category !== 'All Categories' && filters.category !== 'all') {
        products = products.filter(p => p.category === filters.category);
      }
      
      if (filters.brand && filters.brand !== 'Brand' && filters.brand !== 'all') {
        products = products.filter(p => p.brand === filters.brand);
      }
      
      if (filters.priceRange && filters.priceRange !== 'Price Range' && filters.priceRange !== 'all') {
        products = products.filter(p => {
          const price = parseFloat(p.price);
          switch (filters.priceRange) {
            case 'Under $50':
              return price < 50;
            case '$50 - $200':
              return price >= 50 && price <= 200;
            case '$200 - $500':
              return price >= 200 && price <= 500;
            case '$500+':
              return price >= 500;
            default:
              return true;
          }
        });
      }
      
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
        );
      }
      
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price-low':
            products.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
            break;
          case 'price-high':
            products.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
            break;
          case 'newest':
            products.sort((a, b) => b.isNew - a.isNew);
            break;
          case 'rating':
            products.sort((a, b) => parseFloat(b.rating || "0") - parseFloat(a.rating || "0"));
            break;
          default:
            // Recommended: Best sellers first, then by rating
            products.sort((a, b) => {
              if (a.isBestSeller !== b.isBestSeller) {
                return b.isBestSeller - a.isBestSeller;
              }
              return parseFloat(b.rating || "0") - parseFloat(a.rating || "0");
            });
        }
      }
    }

    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const orderNumber = `TM-${new Date().getFullYear()}-${String(this.orders.size + 1).padStart(6, '0')}`;
    const order: Order = { 
      ...insertOrder, 
      id, 
      orderNumber,
      createdAt: new Date().toISOString()
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    return Array.from(this.orders.values()).find(order => order.orderNumber === orderNumber);
  }
}

export const storage = new MemStorage();
