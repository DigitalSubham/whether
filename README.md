# Whether Backend

A simple weather analytics API built with Node.js, Express, and TypeScript. It provides endpoints to fetch weather data and analytics for cities, with PostgreSQL caching.

## Tech Stack

- Node.js
- Express.js (I am not very much familair with NEST JS - But Easily adaptable if required)
- TypeScript
- PostgreSQL (PG) - (used raw query for i like this way better but i know sequilize and primsa as well)
- Weather API (external service)

## Installation

1. Clone the repository.
2. Install dependencies: `npm install`
3. Set up environment variables in `.env`:
   - `DATABASE_URL`: PostgreSQL connection string
   - `WEATHER_API_KEY` : whether api key
   - `PORT`: Server port (default 5000)
4. Run database migrations/schema setup if needed.

## Running the App

- Development: `npm run dev` (uses tsx watch)
- Production: `npm start`

## API Endpoints

- `GET /`: Health check
- `GET /test-db`: Test database connection
- `POST /api/analytics/cities`: Get analytics for multiple cities (body: array of city names)
- `GET /api/analytics/city/:name`: Get analytics for a single city

## Database

Uses PostgreSQL to cache weather data. The schema includes a `weather` table for storing city temperatures and timestamps.
