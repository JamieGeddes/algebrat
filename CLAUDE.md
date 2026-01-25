# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Algebrat is an educational web app teaching algebra to children aged 9-11. It uses a rat character as a visual metaphor for the teacher. The app presents algebra problems, provides visual feedback (green tick/red cross), and allows retry or answer reveal.

## Technology Stack

- TypeScript
- React (frontend) with Vite
- Fastify (API backend)
- npm workspaces (monorepo)

## Project Structure

```
algebrat/
├── client/           # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── vite.config.ts
├── server/           # Fastify backend
│   └── src/
│       ├── routes/
│       └── index.ts
├── shared/           # Shared TypeScript types
│   └── types.ts
└── tsconfig.base.json
```

## Development Commands

```bash
# Install all dependencies (run from root)
npm install

# Run both client and server in development
npm run dev

# Run only frontend (port 5989)
npm run dev:client

# Run only backend (port 3136)
npm run dev:server

# Build all
npm run build
```

## Architecture Notes

- The client proxies `/api` requests to the server during development (configured in vite.config.ts)
- Shared types in `shared/types.ts` are used by both client and server
- Server runs on port 3136, client dev server on port 5989
