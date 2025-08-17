# TechMart E-commerce Application

## Overview

TechMart is a modern e-commerce web application specializing in technology products. Built with a full-stack architecture using React, Express, and TypeScript, it provides a complete online shopping experience including product browsing, cart management, checkout, and order confirmation. The application features a clean, responsive design with comprehensive product filtering, search functionality, and a streamlined purchase flow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Component-based UI using functional components and hooks
- **Wouter**: Lightweight client-side routing for navigation between pages
- **TanStack Query**: Server state management with caching and background updates
- **React Hook Form + Zod**: Form handling with schema validation
- **Radix UI + Tailwind CSS**: Design system using shadcn/ui components for consistent styling
- **Vite**: Fast development server and build tool with HMR support

### Backend Architecture
- **Express.js**: RESTful API server with middleware-based request processing
- **TypeScript**: Type-safe server-side development
- **Memory Storage**: In-memory data storage with sample product data for development
- **Shared Schema**: Common TypeScript types and Zod schemas between client and server

### State Management
- **React Context**: Local state management for cart functionality
- **LocalStorage**: Persistent cart storage across browser sessions
- **TanStack Query**: Server state caching with automatic background refetching

### Component Architecture
- **UI Components**: Reusable shadcn/ui components (Button, Card, Dialog, etc.)
- **Business Components**: Feature-specific components (ProductCard, ShoppingCart, etc.)
- **Layout Components**: Header, Footer, and page structure components
- **Custom Hooks**: Reusable logic for cart management and mobile detection

### Routing Structure
- **Home** (`/`): Product catalog with filtering and search
- **Product Detail** (`/product/:id`): Individual product pages with detailed information
- **Checkout** (`/checkout`): Order form and payment processing
- **Order Confirmation** (`/order/:orderNumber`): Post-purchase confirmation page

### Data Models
- **Products**: Technology items with categories, pricing, inventory, and media
- **Orders**: Customer orders with contact information, items, and totals
- **Cart Items**: Shopping cart entries with product references and quantities

## External Dependencies

### Database
- **Drizzle ORM**: SQL query builder and migration tool
- **PostgreSQL**: Configured for production database (via Neon serverless)
- **Database Schema**: Products and orders tables with JSON fields for complex data

### UI Framework
- **Radix UI**: Unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide Icons**: Consistent icon library
- **Embla Carousel**: Product image galleries and carousels

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **TypeScript**: Static type checking across the entire codebase

### External Services
- **Replit Integration**: Development environment with live preview and collaboration
- **Font Integration**: Google Fonts (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Image Hosting**: Unsplash for product images (development placeholder)

### Runtime Environment
- **Node.js**: Server runtime with ES modules
- **Express Session**: Session management for potential user authentication
- **CORS**: Cross-origin resource sharing for API access