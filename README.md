# Algebrat

Algebrat is an educational web app that teaches algebra to children aged 9-11. A friendly rat character guides students through progressively challenging problems, providing encouragement and feedback along the way.

## How It Works

1. **Choose a difficulty level** on the start screen
2. **Solve algebra problems** by typing your answer
3. **Get instant feedback** - a green tick for correct answers, a red cross for incorrect
4. **Try again or reveal the answer** if you get stuck
5. **Track your progress** with the score counter

## Difficulty Levels

| Level | Problem Type | Example |
|-------|-------------|---------|
| **Easy** | Multiplication | `3x = 15` |
| **Medium** | Two-step equations | `4x + 7 = 31` |
| **Hard** | Variables on both sides | `3x + 5 = x + 13` |
| **Expert** | Brackets and division | `3(x + 2) = x + 16`, `x/4 + 3 = 8` |

At medium, hard and expert levels, easier problems are occasionally mixed in (30% chance) to reinforce foundational skills.

## The Rat Teacher

The rat character responds to your progress with different moods:
- **Cheerful** when presenting a new problem
- **Celebrating** when you answer correctly
- **Encouraging** when you make a mistake
- **Helpful** when revealing an answer

## Tech Stack

- **Frontend**: React with TypeScript, Vite
- **Backend**: Fastify API server
- **Monorepo**: npm workspaces with shared types

## Development

```bash
# Install dependencies
npm install

# Run both client and server
npm run dev

# Run only frontend (port 5989)
npm run dev:client

# Run only backend (port 3136)
npm run dev:server

# Build for production
npm run build
```

## Project Structure

```
algebrat/
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components
│       └── styles/       # CSS
├── server/           # Fastify backend
│   └── src/
│       ├── routes/       # API endpoints
│       └── services/     # Problem generation
└── shared/           # Shared TypeScript types
```