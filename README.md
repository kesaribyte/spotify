# Spotify Clone

A full-stack music streaming web application inspired by Spotify. Built using React, Node.js, Express.js, and MongoDB.

## Features

### Authentication
- User registration and login
- JWT-based authentication using HTTP-only cookies
- Password hashing with bcrypt
- Protected routes

### User Features
- Browse available music
- Play music
- View albums and songs
- Access the music player

### Artist Features
- Artist dashboard
- Upload music
- Create albums
- Manage uploaded music

### Admin Features
- Admin dashboard
- View registered users
- Manage user roles
- Promote users to artists

## Tech Stack

### Frontend
- React
- Vite
- React Router
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS

### Storage
- ImageKit for music file storage

## Project Structure

```text
backend-project/
│
├── backend/
│   ├── scripts/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── model/
│   │   ├── routes/
│   │   └── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kesaribyte/spotify.git
cd spotify
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Add any additional environment variables required by your backend configuration.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/logout` | Logout |
| POST | `/api/music/upload` | Upload music |
| POST | `/api/music/album` | Create album |
| GET | `/api/music` | Get music |
| GET | `/api/music/albums` | Get albums |
| GET | `/api/admin/users` | Get users |
| PATCH | `/api/admin/users/:userId/role` | Update user role |

## Environment Variables

Never commit your `.env` file or expose your database credentials, JWT secret, or ImageKit private key.

## Future Improvements

- Music search functionality
- Playlists and favourites
- Music streaming controls
- Responsive mobile design
- Recently played music
- Improved recommendations

## Author

**Omraje Nilesh Shitole**

- GitHub: [@kesaribyte](https://github.com/kesaribyte)

---

*This project was developed as a full-stack development learning project to practice frontend development, backend APIs, authentication, database management, file uploads, and role-based access control.*