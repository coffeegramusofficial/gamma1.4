# Realm Strategy - Turn-Based Civilization Game

## Overview

Realm Strategy is a turn-based civilization strategy game built with React, Express, and PostgreSQL. Players manage cities, gather resources, play cards to build improvements, recruit military units, and engage in tactical warfare to expand their realm. The game features a main player competing against AI-controlled independent city-states and an empire, with the goal of territorial expansion through diplomacy, culture, or military conquest.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Tailwind CSS for utility-first styling with custom theme extensions
- Radix UI for accessible, composable UI primitives

**State Management:**
- Zustand stores with `subscribeWithSelector` middleware for reactive game state
- Two primary stores: `useStrategyGame` for civilization mechanics and `useGame`/`useAudio` for generic controls
- Client-side only state management (no backend persistence currently implemented)

**UI Architecture:**
- Full-screen fixed positioning to prevent scrolling (`overflow: hidden`)
- 12-column responsive grid layout: 8 columns for game map, 4 columns for UI panels
- Three distinct game phases: menu (instructions/start), playing (active gameplay), and combat (battle resolution)

**Core Game Systems:**
- Five-resource economy: Money, Science, Culture, Diplomacy, Religion
- **64-card common deck system**: At the start of each turn, the current player is dealt 2 cards to choose from
- **Card selection mechanic**: Players pick 1 card to implement (adding it as a city improvement), the unchosen card returns to the bottom of the deck
- Turn-based gameplay with rotating turns between player and AI opponents (independent1, independent2, empire)
- Turn actions only allowed after card selection is complete
- AI automatically selects cards randomly from their 2 dealt cards
- City improvements provide permanent per-turn resource bonuses
- City conquest through declared wars with combat resolution

**Design Patterns:**
- Component-based architecture with clear separation between presentation and logic
- Store-based state management isolating game rules from UI rendering
- Modal overlays for card selection (at turn start) and combat screens
- Icon-based visual language for resources and improvements
- SVG-based game map with opacity-based hover effects (no CSS transforms to prevent positioning bugs)

### Backend Architecture

**Technology Stack:**
- Express.js with TypeScript running in ESM module mode
- Minimal REST API structure with route registration pattern
- Development uses Vite middleware for HMR (Hot Module Replacement)
- Production serves pre-built static assets

**Current Implementation:**
- In-memory storage via `MemStorage` class implementing `IStorage` interface
- User schema defined but not actively used (includes username/password fields)
- No active API endpoints registered (placeholder route structure exists)
- Session management scaffolding present but not implemented

**Backend Design Decisions:**
- Separated Vite development server integration from production static serving
- Custom request logging middleware for API routes
- Error handling middleware configured for consistent error responses
- Database schema prepared for future PostgreSQL integration via Drizzle ORM

### External Dependencies

**Database:**
- Drizzle ORM configured for PostgreSQL with Neon serverless driver
- Schema location: `./shared/schema.ts`
- Migrations output directory: `./migrations`
- Connection via `DATABASE_URL` environment variable
- Currently using in-memory storage; PostgreSQL integration prepared but not active

**Third-Party UI Libraries:**
- Radix UI component suite (30+ primitive components for dialogs, dropdowns, tooltips, etc.)
- React Query (TanStack) for future server state management
- `cmdk` for command palette functionality
- `date-fns` for date manipulation
- `class-variance-authority` and `clsx` for conditional styling

**3D Graphics (Prepared but Not Active):**
- React Three Fiber and Three.js ecosystem
- `@react-three/drei` for 3D helpers
- `@react-three/postprocessing` for visual effects
- GLSL shader support via Vite plugin

**Build Tools:**
- TypeScript with strict mode and ESNext module resolution
- esbuild for server-side bundling
- PostCSS with Tailwind CSS and Autoprefixer
- Path aliases: `@/` for client source, `@shared/` for shared code

**Session Management (Prepared):**
- `connect-pg-simple` for PostgreSQL session store
- Express session scaffolding present but not implemented

**Development Dependencies:**
- `tsx` for running TypeScript server in development
- Replit-specific Vite plugin for runtime error overlays
- Source map support via `@jridgewell/trace-mapping`

**Asset Handling:**
- Support for GLTF/GLB 3D models
- Audio file formats: MP3, OGG, WAV
- Custom font loading via `@fontsource/inter`