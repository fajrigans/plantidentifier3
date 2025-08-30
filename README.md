# VerdantVision - Plant Identification App

A modern web application that uses AI to identify plants from uploaded images. Built with React, TypeScript, and Express, powered by Google's Gemini AI.

## Features

- 🌱 AI-powered plant identification
- 📱 Responsive design
- 🎨 Modern UI with shadcn/ui components
- 🌍 Multi-language support (English & Indonesian)
- 📊 Confidence scoring
- 🌿 Care instructions and habitat information

## Deployment to Vercel

This project has been configured for easy deployment to Vercel. Follow these steps:

### 1. Prerequisites

- Node.js 18+ installed
- A Vercel account
- A GitHub account

### 2. Setup Environment Variables

Before deploying, you'll need to set up the following environment variables in your Vercel dashboard:

- `GROQ_API_KEY` - Your Groq API key (Required)
  - Get your API key from: https://console.groq.com/keys
  - This is essential for plant identification functionality
- `DATABASE_URL` - Your PostgreSQL database URL (optional, uses in-memory storage by default)

### 3. Deploy to Vercel

#### Option A: Deploy from GitHub (Recommended)

1. Push your code to a GitHub repository
2. Connect your GitHub account to Vercel
3. Import your repository in Vercel
4. Vercel will automatically detect the settings from `vercel.json`
5. Add your environment variables in the Vercel dashboard
6. Deploy!

#### Option B: Deploy using Vercel CLI

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts to deploy

### 4. Build Commands

The project uses these commands:
- `npm run build` - Builds the application
- `npm run dev` - Runs development server
- `npm run start` - Runs production server

### 5. Project Structure

```
VerdantVision/
├── api/                 # Vercel serverless functions
│   ├── identify.ts     # Plant identification endpoint
│   └── recent.ts       # Recent identifications endpoint
├── client/             # React frontend
├── server/             # Express backend (for local development)
├── shared/             # Shared types and schemas
└── vercel.json         # Vercel deployment configuration
```

## Local Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env`
4. Run development server: `npm run dev`

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express, TypeScript
- **AI**: Groq with Llama 3.2 Vision model
- **Database**: PostgreSQL with Drizzle ORM
- **Deployment**: Vercel

## License

MIT License