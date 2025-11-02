# Realm Strategy - Turn-Based Civilization Game

## Overview

This is a turn-based civilization strategy game built with React, Express, and PostgreSQL. Players manage cities, gather resources, play cards to build improvements, recruit military units, and engage in combat to expand their realm. The game features a map-based interface where players interact with cities, manage five different resource types (money, science, culture, diplomacy, religion), and compete against AI-controlled factions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:** React with TypeScript, Vite build system, Tailwind CSS for styling

**UI Framework:** Radix UI components for accessible, composable UI primitives

**State Management:** Zustand with subscribeWithSelector middleware for game state management

**Key Design Decisions:**
- Component-based architecture with separation of concerns between game logic (stores) and presentation (components)
- Two primary state stores: `useStrategyGame` for civilization game logic and `useGame`/`useAudio` for generic game controls
- Full-screen canvas-based approach with fixed positioning to prevent scrolling
- Responsive grid layout (12-column) separating map view (8 cols) from UI panels (4 cols)

**Game Phases:**
- Menu phase: Main menu with game instructions
- Playing phase: Active gameplay with resource management and card system
- Combat phase: Turn-based combat resolution screen

**Core Game Mechanics:**
- Resource system with 5 types tracked per city
- Card-based building system (2 random cards per turn)
- Military recruitment (max 5 units in army deck)
- City conquest through declared wars
- Village acquisition through special cards

### Backend Architecture

**Technology Stack:** Express.js with TypeScript, ESM module system

**Server Structure:**
- Minimal REST API setup with route registration pattern
- Middleware for request logging and JSON parsing
- Development mode uses Vite middleware for hot module replacement
- Production mode serves static built assets

**Current Implementation:**
- In-memory storage layer (`MemStorage` class) implementing `IStorage` interface
- Extensible storage pattern designed for future database integration
- User CRUD operations defined but not currently connected to game logic

**Build Strategy:**
- Frontend: Vite bundles React application to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- Separate development and production execution paths

### Database Design

**ORM:** Drizzle ORM with PostgreSQL dialect

**Schema Definition:**
- Users table with username/password authentication fields
- Zod validation schemas for type-safe insertions
- Migration files output to `./migrations` directory

**Current State:**
- Database schema exists but game state is client-side only
- No persistence of game progress or user sessions
- Storage interface prepared for future database integration

**Design Intent:**
- User authentication system scaffold in place
- Game state could be persisted to database in future iterations
- Schema can be extended for multiplayer functionality

### External Dependencies

**Database Service:**
- Neon serverless PostgreSQL (`@neondatabase/serverless`)
- Connection via `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations

**UI Component Libraries:**
- Radix UI primitives for 30+ accessible components
- Provides foundation for modals, dropdowns, tooltips, etc.
- Theme system with CSS custom properties for dark mode support

**3D Graphics (Prepared but Unused):**
- React Three Fiber and Drei helpers installed
- GLSL shader support via vite-plugin-glsl
- Postprocessing effects library available
- Currently the game uses 2D SVG-based map instead of 3D

**Styling:**
- Tailwind CSS with custom theme extending default palette
- Class variance authority for component variants
- PostCSS for processing

**Development Tools:**
- Replit-specific error overlay plugin
- TypeScript with strict mode enabled
- Path aliases for clean imports (`@/`, `@shared/`)

**Key Architectural Notes:**
- Game state is entirely client-side with no backend persistence
- Storage layer exists as abstraction for future multiplayer/persistence
- 3D rendering capabilities installed but 2D implementation chosen
- Modular component system allows easy feature expansion