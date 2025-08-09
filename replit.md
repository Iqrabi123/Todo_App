# TaskFlow - Smart TODO Manager

## Overview

TaskFlow is a modern web-based task management application inspired by Todoist's clean design principles. It provides users with an intuitive interface to organize their tasks using priority-based notifications and smart filtering capabilities. The application features a full-stack architecture with a React frontend and Express backend, designed to help users stay productive through efficient task organization and management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI design
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API development
- **Language**: TypeScript throughout the entire stack for consistency and type safety
- **Database Integration**: Drizzle ORM configured for PostgreSQL with Neon serverless database
- **Data Storage**: Dual storage approach - in-memory storage for development and PostgreSQL for production
- **API Design**: RESTful endpoints following standard HTTP conventions for task CRUD operations

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless platform for scalable cloud deployment
- **ORM**: Drizzle ORM with TypeScript-first approach for database operations
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Migration System**: Drizzle Kit for database schema management and migrations
- **Schema Design**: Centralized schema definitions in shared directory for type consistency

### Core Features and Components
- **Task Management**: Full CRUD operations with priority levels (low, medium, high, urgent)
- **Smart Filtering**: Multi-dimensional filtering by status, priority, and due date
- **Progress Tracking**: Visual progress indicators and completion statistics
- **Notifications**: Browser-based notification system for task reminders and due dates
- **Responsive Design**: Mobile-first approach with adaptive layouts using Tailwind breakpoints

### Development Tools and Configuration
- **Development Server**: Vite with hot module replacement and React Fast Refresh
- **TypeScript Configuration**: Strict mode enabled with path mapping for clean imports
- **Code Quality**: ESLint integration for consistent code standards
- **Build Process**: Separate build processes for client (Vite) and server (esbuild) bundling
- **Environment Management**: Environment-based configuration with development/production modes

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting platform for production data storage
- **Drizzle ORM**: Modern TypeScript ORM for database operations and schema management

### UI and Component Libraries
- **shadcn/ui**: Comprehensive React component library built on Radix UI primitives
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling and responsive design
- **Lucide React**: Modern icon library with consistent design language

### Development and Build Tools
- **Vite**: Next-generation build tool for fast development and optimized production builds
- **TypeScript**: Static type checking for enhanced developer experience and code reliability
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation library for runtime type checking and form validation

### Utility Libraries
- **TanStack Query**: Powerful data fetching and state management for server state
- **date-fns**: Comprehensive date utility library for date manipulation and formatting
- **class-variance-authority**: Utility for creating type-safe component variants
- **clsx**: Conditional className utility for dynamic styling

### Fonts and Assets
- **Inter Font**: Modern sans-serif font family loaded via Google Fonts for clean typography
- **Custom CSS Variables**: Theme-based design system with consistent color palette and spacing