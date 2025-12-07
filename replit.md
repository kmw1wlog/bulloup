# BulloUP - Gamified Financial Education Platform

## Overview

BulloUP is a gamified financial education platform that teaches investment concepts through interactive historical economic scenarios. The application combines gaming aesthetics with financial credibility, allowing users to experience past economic events and make investment decisions in a risk-free environment. Users progress through scenarios, earn experience points, level up, and build their understanding of financial concepts through engaging, story-driven gameplay.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18+ with TypeScript
- Vite as build tool and development server
- Wouter for client-side routing
- TanStack Query (React Query) for server state management
- Framer Motion for animations and transitions
- Recharts for financial data visualization

**UI Framework:**
- shadcn/ui component library (Radix UI primitives)
- Tailwind CSS for styling with custom design system
- Custom theming supporting dark/light modes with extensive color variables

**Design System:**
- Gaming-inspired aesthetic (League of Legends, Valorant influence)
- Premium fintech credibility (Robinhood, Revolut inspiration)
- Typography: Inter (primary), Orbitron (gaming headers), Roboto Mono (financial data)
- Dark-first color scheme with sophisticated gradients and purple accent colors
- Responsive design with mobile-first breakpoints

**State Management:**
- Local component state with React hooks
- Game state managed at App component level and passed down
- Progressive XP/leveling system with automatic level-up calculations

**Key Features:**
- Multi-mode game system (History Mode, Value Investing, Trading, Financial Training)
- Scenario-based learning with branching choices
- Real-time chart animations for financial data
- Interactive financial term tooltips with hover/touch support
- Progress tracking with XP, levels, and asset management

### Backend Architecture

**Technology Stack:**
- Express.js server with TypeScript
- HTTP server setup (no WebSocket implementation currently)
- RESTful API design pattern

**API Structure:**
- `/api/scenarios` - GET all available scenarios
- `/api/scenarios/:id` - GET specific scenario details
- `/api/game-modes` - GET available game modes
- `/api/game-state/:userId` - GET/PATCH user game state

**Storage Layer:**
- Interface-based storage abstraction (IStorage)
- In-memory storage implementation (MemStorage)
- Prepared for database migration with consistent interface
- User and game state management separated

**Development vs Production:**
- Vite dev server integration in development mode
- Static file serving for production builds
- Request logging middleware for API monitoring

### Data Models

**Core Entities:**
- Users: Authentication-ready with username/password fields
- Game State: XP, level, total assets, completed scenarios
- Scenarios: Multi-scene story structures with choices
- Choices: Outcomes (success/failure/neutral), asset changes, XP rewards
- Chart Data: Time-series financial data with event markers

**Validation:**
- Zod schemas generated from Drizzle ORM definitions
- Type-safe data structures shared between client/server

### Build System

**Development:**
- Vite HMR for instant client updates
- tsx for running TypeScript server directly
- Hot reload with source map support

**Production:**
- Custom build script using esbuild for server bundling
- Vite for client optimized bundle
- Dependency bundling allowlist for improved cold start performance
- Single compiled output (dist/index.cjs for server, dist/public for client)

## External Dependencies

### Database

**Configured:**
- PostgreSQL via Drizzle ORM
- Connection string expected via DATABASE_URL environment variable
- Migration system ready (drizzle-kit)
- Schema defined with users and game state tables

**Current State:**
- Database schema defined but not actively used
- In-memory storage implementation for development
- Easy migration path to Postgres when needed

### UI Component Libraries

- Radix UI primitives for accessible components
- shadcn/ui configuration with New York style variant
- Extensive component catalog (30+ components)

### Fonts

- Google Fonts CDN integration
- Inter (UI), Orbitron (gaming), Roboto Mono (financial data)
- Preconnected for performance

### Session Management

**Prepared (not active):**
- connect-pg-simple for PostgreSQL session store
- express-session configured in dependencies
- Authentication infrastructure ready for implementation

### Development Tools

- Replit-specific Vite plugins for error overlays and dev banners
- TypeScript strict mode enabled
- Path aliases configured (@/, @shared/, @assets/)

### Potential Future Integrations

Based on dependencies present but not yet implemented:
- Authentication system (passport, passport-local, jsonwebtoken)
- Email capabilities (nodemailer)
- File uploads (multer)
- Payment processing (stripe)
- Rate limiting (express-rate-limit)
- Additional AI providers (OpenAI, Google Generative AI)