# Overview

This is a full-stack web application built with React (frontend) and Express.js (backend), designed as a redirect application that forwards users to an external URL. The application features a modern UI built with shadcn/ui components and Tailwind CSS, with a PostgreSQL database integration using Drizzle ORM. The current implementation includes a simple redirect page with progress indicators and fallback mechanisms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js with middleware for JSON parsing and request logging
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Client**: Neon serverless PostgreSQL driver
- **Session Management**: PostgreSQL session store with connect-pg-simple
- **Development**: tsx for TypeScript execution in development
- **Build**: esbuild for production bundling

## Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`
- **Migrations**: Drizzle Kit for schema migrations in `/migrations` directory
- **Current Schema**: Users table with id (UUID), username (unique), and password fields

## Development Setup
- **Monorepo Structure**: Client and server code in separate directories with shared types
- **Path Aliases**: TypeScript path mapping for clean imports (@/ for client, @shared for shared code)
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **Type Safety**: Strict TypeScript configuration across frontend, backend, and shared code

## Storage Architecture
- **Interface Pattern**: IStorage interface for data operations with MemStorage implementation
- **Database Integration**: Configured for PostgreSQL but currently using in-memory storage
- **CRUD Operations**: Abstracted storage layer supporting user management operations

# External Dependencies

## Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form
- **UI Framework**: Radix UI primitives, shadcn/ui components, Tailwind CSS
- **State Management**: TanStack React Query for server state
- **Utilities**: clsx, class-variance-authority for styling, date-fns for date handling
- **Development**: Vite, TypeScript, PostCSS, Autoprefixer

## Backend Dependencies
- **Core**: Express.js, TypeScript, tsx for development
- **Database**: Drizzle ORM, Neon serverless driver, PostgreSQL session store
- **Validation**: Zod with Drizzle Zod integration
- **Build**: esbuild for production bundling
- **Development**: Drizzle Kit for database migrations

## Database Services
- **Primary Database**: PostgreSQL (configured for Neon serverless)
- **Session Storage**: PostgreSQL-based session management
- **Schema Management**: Drizzle Kit for migrations and schema updates

## Development Tools
- **Replit Integration**: Vite plugins for error handling, cartographer, and dev banner
- **Type Generation**: Drizzle ORM automatic type inference
- **Hot Reload**: Vite HMR for frontend, tsx for backend development

## Current Functionality
- **Redirect Service**: Automated redirect to external URL with progress indication
- **User Interface**: Modern, responsive design with loading states and fallback options
- **Database Ready**: Full PostgreSQL setup with user management schema (currently using memory storage)
- **Type Safety**: End-to-end TypeScript with shared types between client and server