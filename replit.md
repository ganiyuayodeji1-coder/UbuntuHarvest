# Ubuntu Harvests - Agricultural Export Platform

## Overview

Ubuntu Harvests is a full-stack web application designed for an agricultural export startup that connects Nigerian farmers to global markets. The platform showcases premium Nigerian crops (Hibiscus, Sesame Seeds, and Cashew Nuts) while emphasizing ethical sourcing, sustainability, and community empowerment. Built as a modern single-page application with React frontend and Express backend, it features product showcases, price inquiry systems, contact forms, and comprehensive information about the company's Ubuntu philosophy ("I am because we are").

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/UI components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for brand colors (Ubuntu green, hibiscus red, earth gray)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form schemas

### Backend Architecture  
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for price inquiries and contact messages
- **Data Validation**: Zod schemas shared between frontend and backend
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development Setup**: Hot module replacement via Vite integration in development mode

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema Management**: Centralized schema definitions in `/shared/schema.ts`
- **Database**: PostgreSQL (configured via Neon serverless driver)
- **Migrations**: Drizzle Kit for database schema migrations
- **Current Implementation**: Memory-based storage for development with database schema ready for production

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Prepared Infrastructure**: User schema and storage methods defined for future authentication implementation
- **Session Management**: Express session configuration present but not actively used

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL provider for production database hosting
- **Connection**: Environment variable-based database URL configuration

### UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives for components
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Shadcn/UI**: Pre-built component library providing consistent design patterns
- **Lucide React**: Icon library for consistent iconography throughout the application

### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **TypeScript**: Full type safety across frontend, backend, and shared code
- **ESBuild**: Fast bundling for production server builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Asset Management
- **Static Assets**: Images and documents stored in `/attached_assets` directory
- **Image Sources**: External images via Unsplash for product photography
- **Fonts**: Google Fonts integration (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)

### Third-party Services
- **Email/Contact**: Form submissions stored in database (no external email service configured)
- **Image Hosting**: Unsplash for high-quality product and agricultural imagery
- **CDN**: Google Fonts CDN for typography assets