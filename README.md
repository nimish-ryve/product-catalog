# Product Catalog Management System

A full-stack application for managing product catalogs with AI-powered image generation using Google Gemini.

## Features

- Upload single or multiple product images
- AI-powered catalog image generation using Google Gemini
- Modern, responsive UI with Tailwind CSS
- RESTful API backend

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Axios for API calls

### Backend
- Node.js with Express
- Multer for file uploads
- Google Generative AI SDK for Gemini integration
- CORS enabled for cross-origin requests

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Google AI API key (for Gemini)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   # In backend/.env
   GOOGLE_AI_API_KEY=your_gemini_api_key
   PORT=3001
   ```

4. Start the development servers:
   ```bash
   npm run dev
   ```

The frontend will run on http://localhost:5173 and the backend on http://localhost:3001.

## API Endpoints

- `POST /api/upload` - Upload images
- `POST /api/catalog/generate` - Generate catalog using Gemini AI
- `GET /api/catalogs` - Get all generated catalogs
- `GET /api/health` - Health check

## Environment Variables

### Backend
- `GOOGLE_AI_API_KEY` - Your Google AI API key for Gemini
- `PORT` - Server port (default: 3001)

## License

MIT
