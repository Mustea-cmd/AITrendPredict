# Overview

This is Augie Analytics - an AI Analytics Dashboard application built with a modern full-stack architecture. The application provides data visualization, machine learning insights, and transaction analytics capabilities. It features a React frontend with shadcn/ui components, an Express.js backend, and PostgreSQL database integration using Drizzle ORM. The system is designed to handle data uploads, process them through ML models, and present actionable insights through interactive charts and KPI metrics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Charts**: Recharts library for data visualization

**Component Structure**:
- Layout components (Sidebar, TopBar) for consistent navigation
- Dashboard components for KPI cards, charts, and data tables
- Reusable UI components following shadcn/ui patterns
- File upload component with progress tracking and validation

## Backend Architecture

**Framework**: Express.js with TypeScript running in ESM mode
- **API Design**: RESTful endpoints under `/api` prefix
- **File Uploads**: Multer middleware for handling multipart/form-data
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Request Logging**: Custom middleware for API request logging and performance monitoring

**Development Setup**:
- Vite integration for development with HMR support
- Static file serving for production builds
- TypeScript compilation with strict mode enabled

## Data Storage Solutions

**Database**: PostgreSQL with Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Migrations**: Drizzle Kit for schema management and migrations
- **Connection**: @neondatabase/serverless for optimal performance

**Schema Design**:
- Users table with role-based access
- Datasets table for file upload tracking with processing status
- Transactions table for financial data with ML predictions
- KPI metrics table for dashboard metrics
- ML models table for tracking model performance
- Insights table for storing AI-generated insights

**Storage Strategy**:
- In-memory storage implementation for development/testing
- Database-backed storage for production workloads
- Pagination support for large datasets

## Authentication and Authorization

**Current State**: Basic user schema with username/password fields and role-based access
- User roles include "analyst" as default
- Password storage preparation (likely for future bcrypt implementation)
- Session management structure in place

## External Dependencies

**Core Framework Dependencies**:
- React ecosystem (React 18, React DOM, TanStack Query)
- Express.js with TypeScript support
- Drizzle ORM with PostgreSQL adapter

**UI and Styling**:
- Radix UI primitives for accessible components
- Tailwind CSS for utility-first styling
- Lucide React for consistent iconography
- Class Variance Authority for component variants

**Development Tools**:
- Vite for fast development builds and HMR
- TypeScript for type safety
- ESBuild for production builds
- Replit-specific plugins for cloud development

**Data Visualization**:
- Recharts for interactive charts and graphs
- Embla Carousel for image/content carousels
- React Hook Form with Zod for form validation

**Database and Storage**:
- @neondatabase/serverless for PostgreSQL connection
- Drizzle Kit for database migrations
- Connect-pg-simple for session storage (PostgreSQL-backed)

**Utilities**:
- Date-fns for date manipulation
- Clsx and Tailwind Merge for conditional styling
- Nanoid for unique ID generation
- Zod for runtime type validation