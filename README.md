# DFW AI Startup Competition 2026

Full-stack application for managing the DFW AI Startup Competition, featuring a React frontend and Node.js/Express backend.

## Project Structure

```
dfw-ai-startup-competition-2026/
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/           # API client and services
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and context providers
│   │   ├── pages/         # Page components
│   │   └── utils/         # Helper functions
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/               # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/        # API routes
│   │   ├── models/        # Data models (future)
│   │   ├── middleware/    # Express middleware
│   │   ├── config/        # Configuration files
│   │   └── server.js      # Main server file
│   └── package.json
├── package.json           # Root package.json for scripts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dfw-ai-startup-competition-2026
```

2. Install dependencies for both frontend and backend:
```bash
npm run install:all
```

Or install manually:
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Development

Start both frontend and backend in development mode:
```bash
npm run dev
```

Or run them separately:

**Backend:**
```bash
npm run dev:backend
# Server runs on http://localhost:3001
```

**Frontend:**
```bash
npm run dev:client
# Vite dev server runs on http://localhost:5173
```

### Environment Variables

#### Backend (.env in backend/)
```env
PORT=3001
NODE_ENV=development
APP_ID=your_app_id
API_BASE_URL=http://localhost:3001
FRONTEND_URL=http://localhost:5173
```

#### Frontend (.env in client/)
```env
VITE_API_BASE_URL=http://localhost:3001
```

### Building for Production

Build the frontend:
```bash
npm run build
```

This creates optimized production files in `client/dist/`.

### Production Deployment

1. Build the frontend:
```bash
cd client
npm run build
```

2. Start the backend server:
```bash
cd backend
npm start
```

The backend can serve the built frontend files or you can deploy them separately to a CDN/static hosting.

## API Endpoints

### Participants
- `GET /api/entities/participant` - List all participants
- `GET /api/entities/participant/:id` - Get participant by ID
- `POST /api/entities/participant` - Create new participant
- `PUT /api/entities/participant/:id` - Update participant
- `DELETE /api/entities/participant/:id` - Delete participant

### Authentication
- `GET /api/auth/me` - Get current user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Health Check
- `GET /api/health` - Server health status

## Technologies Used

### Frontend
- React 18
- Vite
- React Router
- TanStack Query (React Query)
- Tailwind CSS
- Radix UI Components
- Framer Motion
- Axios

### Backend
- Node.js
- Express
- CORS
- Axios
- dotenv

## Development Notes

- The backend currently uses in-memory storage. For production, integrate a proper database (PostgreSQL, MongoDB, etc.)
- Authentication is mocked. Implement proper JWT or session-based auth for production
- CORS is configured to allow requests from the frontend during development

## License

Private - DFW AI Startup Competition 2026
