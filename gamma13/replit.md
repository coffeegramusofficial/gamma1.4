# Realm Strategy - Turn-Based Civilization Game

## Overview

Realm Strategy is a turn-based civilization strategy game built with React, TypeScript, and Express. Players manage cities, gather resources, build improvements through a card-drafting system, recruit military units, and engage in strategic warfare. The game features AI opponents with distinct personalities and a resource-driven economy across five categories: Money, Science, Culture, Diplomacy, and Religion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR
- Tailwind CSS with custom theme configuration for utility-first styling
- Radix UI component primitives for accessible, composable UI elements
- React Three Fiber and Drei for potential 3D rendering capabilities (infrastructure present)

**State Management:**
- Zustand stores with `subscribeWithSelector` middleware for reactive state updates
- Two primary stores:
  - `useStrategyGame`: Manages all civilization game mechanics (resources, cities, cards, combat)
  - `useAudio`: Handles audio state including background music and mute controls
- Client-side only state management - no backend persistence currently implemented
- Store-based architecture isolating game logic from UI rendering

**UI Architecture:**
- Full-screen fixed positioning with `overflow: hidden` to prevent scrolling
- Responsive 12-column grid layout: 8 columns for game map, 4 columns for UI panels
- Three distinct game phases:
  - `menu`: Main menu with instructions and start button
  - `playing`: Active gameplay with resource management and card selection
  - `combat`: Turn-based battle resolution screen
- Modal overlay system for card selection and combat screens

**Core Game Mechanics:**
- **Card Selection System**: At the start of each turn, the current player draws 2 random cards and must select 1 to implement (the other returns to the deck bottom)
- **Turn Actions**: Players can only perform actions (building, recruiting, declaring war) after completing card selection
- **64-card common deck**: Shared deck system with cards providing building improvements and special effects
- **City Improvements**: Selected cards become permanent improvements providing per-turn resource bonuses
- **Five-Resource Economy**: Money, Science, Culture, Diplomacy, Religion tracked per city
- **Military System**: Army deck with max 5 units, each with attack/defense stats
- **Combat Resolution**: Power-based calculation comparing army strength vs defender city strength
- **AI Opponents**: Three AI players (independent1, independent2, empire) with automatic card selection

**Design Patterns:**
- Component-based architecture with clear separation of concerns
- SVG-based game map with opacity hover effects (avoiding CSS transforms to prevent positioning bugs)
- Icon-based visual language using Lucide React icons mapped to game resources and buildings
- Web Audio API for procedural sound effects (card selection, purchases, turn end)
- Background music system with mute toggle

### Backend Architecture

**Technology Stack:**
- Express.js with TypeScript
- ESM module system throughout
- HTTP server created via Node's `http.createServer`

**Server Structure:**
- Minimal REST API setup with route registration pattern in `server/routes.ts`
- Middleware chain: JSON parsing, URL encoding, request logging with duration tracking
- Development mode: Vite middleware integration for HMR
- Production mode: Static asset serving from `dist/public`
- Custom logger formatting timestamps in 12-hour format

**Storage Layer:**
- In-memory storage implementation (`MemStorage` class)
- `IStorage` interface pattern for potential future database integration
- Currently implements basic user CRUD operations (getUser, getUserByUsername, createUser)
- No active backend routes defined - ready for expansion

**Database Schema (Prepared but Unused):**
- Drizzle ORM configured for PostgreSQL
- Schema defined in `shared/schema.ts` with users table
- Zod validation schemas for type-safe data insertion
- Migration support configured but database not actively used in current game implementation

### External Dependencies

**UI Component Libraries:**
- Radix UI suite: Provides 20+ accessible component primitives (Dialog, Popover, Dropdown, Accordion, etc.)
- Tailwind CSS: Utility-first styling with custom theme extensions for colors and spacing
- Lucide React: Icon library for resource indicators and UI elements
- class-variance-authority and clsx: Utility for conditional className composition

**State Management:**
- Zustand: Lightweight state management with middleware support
- TanStack React Query: Configured for potential API data fetching (infrastructure present but unused)

**3D Rendering (Infrastructure Present):**
- React Three Fiber: React renderer for Three.js
- @react-three/drei: Helper utilities for R3F
- @react-three/postprocessing: Post-processing effects
- vite-plugin-glsl: GLSL shader support in Vite

**Audio:**
- Web Audio API: Browser-native audio context for procedural sound generation
- HTML5 Audio: Background music playback

**Backend:**
- Express.js: Web server framework
- Drizzle ORM: TypeScript ORM for PostgreSQL
- @neondatabase/serverless: Serverless PostgreSQL driver
- connect-pg-simple: PostgreSQL session store (configured but unused)

**Build Tools:**
- Vite: Build tool and dev server with HMR
- esbuild: Fast JavaScript bundler for server-side code
- TypeScript: Type checking across client and server
- PostCSS with Autoprefixer: CSS processing pipeline

**Development:**
- tsx: TypeScript execution for dev server
- @replit/vite-plugin-runtime-error-modal: Enhanced error reporting in development