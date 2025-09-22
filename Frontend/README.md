# TrueGradient Assignment - React Chat Application

A full-stack React application with authentication and chat functionality built with Redux Toolkit, Express.js, and MongoDB.

## Features

- **Authentication Flow**: Sign-In and Sign-Up pages with real backend API
- **State Management**: Redux Toolkit for application state management
- **Modern UI**: Built with Tailwind CSS, pixel-perfect design matching reference
- **Real Backend**: Express.js server with MongoDB integration
- **Security**: JWT-based authentication with password hashing

## Tech Stack

### Frontend
- React 19.1.1
- Redux Toolkit
- React Router DOM
- Tailwind CSS
- Axios

### Backend
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the `backend` directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/truegradient
   JWT_SECRET=your_jwt_secret_key_here
   PORT=3001
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   npm run server
   ```

2. **Start Frontend (in a new terminal)**
   ```bash
   npm start
   ```

3. **Or run both simultaneously**
   ```bash
   npm run dev
   ```

### Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Project Structure

```
truegradient_assignment/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── store/
│   └── App.js
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

## Current Status

✅ **Completed:**
- Authentication flow (Sign-In/Sign-Up)
- Redux Toolkit state management
- Backend API with MongoDB
- Pixel-perfect UI matching reference design
- Password visibility toggles
- Form validation and error handling

🚧 **In Progress:**
- Chat UI implementation
- Credits counter and notifications
- Deployment setup

## Next Steps

1. Implement chat window with left-panel layout
2. Add credits counter and notification panel
3. Deploy application
4. Add real-time messaging functionality

## Development Notes

- The application uses JWT tokens stored in localStorage
- All API calls include proper error handling
- UI is fully responsive and matches the reference design
- Backend includes proper password hashing and validation