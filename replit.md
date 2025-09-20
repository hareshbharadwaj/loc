# WanderLens - Travel Photo Sharing App

## Overview
WanderLens is a Next.js travel photo sharing application that allows users to share travel photos, discover new destinations, and generate travel itineraries using AI. The app features social sharing, location finding, expense tracking, and AI-powered travel recommendations.

## Project Structure
- **Frontend**: Next.js 15.3.3 with React 18
- **Styling**: Tailwind CSS with Radix UI components
- **AI Integration**: Google AI (Genkit) for travel itinerary generation and location finding
- **Authentication**: Mock authentication using localStorage (for development)
- **Maps**: Google Maps integration for location services

## Recent Changes (September 20, 2025)
- Successfully imported and configured project for Replit environment
- Installed all npm dependencies and resolved package availability issues
- Updated Next.js configuration to work with Replit proxy system
- Configured development server to run on port 5000 with 0.0.0.0 binding
- Set up deployment configuration for autoscale deployment
- Resolved TypeScript and LSP diagnostics issues
- Application tested and confirmed working correctly with screenshots
- Cross-origin warnings are informational only and don't affect functionality

## Development Setup
The project is configured to run with:
- Frontend server on port 5000
- Next.js with Turbopack for fast development
- Host binding to 0.0.0.0 for Replit compatibility
- Cross-origin requests allowed for proxy compatibility

## Environment Variables (Optional)
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: For Google Maps integration
- `GOOGLE_AI_API_KEY`: For AI-powered features

Note: The app works with mock data when API keys are not configured.

## Key Features
- Travel photo sharing and discovery
- AI-powered travel itinerary generation
- Location-based recommendations
- Expense tracking for trips
- User authentication and profiles
- Interactive maps and location finding

## Deployment
Configured for Replit autoscale deployment with:
- Build command: `npm run build`
- Run command: `npm start`
- Target: autoscale (stateless web app)