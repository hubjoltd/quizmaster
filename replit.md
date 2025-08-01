# Tamariki Quiz - Interactive Learning Platform

## Overview

Tamariki Quiz is a comprehensive quiz and learning management application built as a full-stack web application. The platform allows users to take interactive quizzes across different subjects (Mathematics, Science, English), track their progress, and manage their learning journey. The application features a modern React frontend with a Node.js/Express backend, utilizing in-memory storage for offline functionality. The app is designed as a mobile-first progressive web application with no login requirements and complete offline capability.

## User Preferences

Preferred communication style: Simple, everyday language.
Design preferences: Trendy, animated UI elements with realistic data display.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support (light/dark modes)
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Mobile-First Design**: Responsive design with bottom navigation for mobile experience

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API architecture with structured endpoints
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request logging and performance monitoring
- **Development**: Hot module replacement via Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL as the primary database
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Connection**: Neon Database serverless driver for PostgreSQL connectivity
- **Schema Management**: Centralized schema definitions with Zod validation
- **Fallback Storage**: In-memory storage implementation for development/testing

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: CORS handling and request validation middleware
- **User State**: Session-based authentication without JWT complexity

### Core Features Architecture
- **Quiz System**: Multi-type questions (multiple choice, true/false, fill-in-blank) with scoring
- **Progress Tracking**: Comprehensive user progress analytics starting from zero (no fake data)
- **Subject Management**: Hierarchical content organization (subjects > chapters > questions) with accurate chapter counts
- **Session Management**: Persistent quiz sessions with state restoration capabilities
- **Real-time Feedback**: Immediate answer validation and explanations in Practice mode only
- **Bookmarking System**: Working bookmark functionality for saving questions with local storage
- **Multi-Screen Navigation**: Progress tracking, saved questions, and settings screens
- **Airtel-Style Splash Screen**: Trendy animated loading screen with gradient background and floating particles
- **Bottom Navigation**: Trendy animated navigation bar with smooth transitions
- **Offline Functionality**: Complete offline operation with no login requirements

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting platform
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Headless UI component primitives for accessibility
- **Shadcn/ui**: Pre-built component library with consistent design system
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Development environment integration for Replit platform

### Validation and Forms
- **Zod**: Runtime type validation and schema definition
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### State Management
- **TanStack React Query**: Server state management, caching, and synchronization
- **Wouter**: Lightweight client-side routing solution

### Date and Utilities
- **date-fns**: Modern date utility library
- **class-variance-authority**: Utility for building component variants
- **clsx**: Conditional className utility
- **nanoid**: URL-safe unique ID generator