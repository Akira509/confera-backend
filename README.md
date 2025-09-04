# Backend API - Modular Architecture

This backend follows a clean, modular architecture pattern for better maintainability and scalability.

## Project Structure

```
Backend/
├── config/          # Configuration files
│   └── database.js  # Database connection configuration
├── controllers/     # HTTP request handlers
│   ├── userController.js
│   └── roomController.js
├── middleware/      # Custom middleware functions
│   └── auth.js     # JWT authentication middleware
├── models/          # Database schemas and models
│   ├── User.js
│   └── Room.js
├── routes/          # API route definitions
│   ├── index.js
│   ├── userRoutes.js
│   └── roomRoutes.js
├── services/        # Business logic layer (facades)
│   ├── userService.js
│   ├── roomService.js
│   └── socketService.js
├── utils/           # Utility functions (future use)
├── app.js           # Express app configuration
├── server.js        # Server entry point
└── package.json
```

## Architecture Layers

### 1. **Models** (Data Access Layer)
- `User.js` - User schema and model
- `Room.js` - Room schema and model

### 2. **Services** (Business Logic Layer)
- `userService.js` - User-related business logic
- `roomService.js` - Room-related business logic
- `socketService.js` - WebSocket handling logic

### 3. **Controllers** (Request Handling Layer)
- `userController.js` - HTTP request handlers for user operations
- `roomController.js` - HTTP request handlers for room operations

### 4. **Routes** (API Definition Layer)
- `userRoutes.js` - User API endpoints
- `roomRoutes.js` - Room API endpoints

### 5. **Middleware** (Cross-cutting Concerns)
- `auth.js` - JWT authentication middleware

### 6. **Configuration**
- `database.js` - Database connection setup

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Rooms
- `POST /api/rooms` - Create a new room
- `POST /api/rooms/:roomId/join` - Join an existing room
- `GET /api/rooms/:roomId` - Get room information

### WebSocket Events
- Real-time communication for video calls
- Chat functionality
- Screen sharing

## Benefits of This Architecture

1. **Separation of Concerns** - Each layer has a specific responsibility
2. **Maintainability** - Easy to locate and modify specific functionality
3. **Testability** - Each layer can be tested independently
4. **Scalability** - Easy to add new features without affecting existing code
5. **Reusability** - Services can be reused across different controllers
6. **Clean Code** - Follows SOLID principles and clean architecture patterns

## Running the Application

1. Install dependencies: `npm install`
2. Set up environment variables in `.env` file
3. Start the server: `npm start`

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)
