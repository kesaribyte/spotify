# 🎵 Spotify Clone

A full-stack music streaming web application inspired by Spotify. Built using **React, Node.js, Express.js, and MongoDB**.

## 📸 Screenshots

# 🎵 Spotify Clone

A full-stack music streaming web application inspired by Spotify. Built using **React, Node.js, Express.js, and MongoDB**.

---

## 📸 Application Preview

<p align="center">
  <img src="screenshots/home.png" width="100%" alt="Spotify Clone Home Page"/>
</p>

<table>
  <tr>
    <td width="50%">
      <img src="screenshots/login.png" width="100%" alt="Login Page"/>
      <p align="center"><b>Login Page</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/register.png" width="100%" alt="Register Page"/>
      <p align="center"><b>Register Page</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/artist-dashboard.png" width="100%" alt="Artist Dashboard"/>
      <p align="center"><b>Artist Dashboard</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/admin-dashboard.png" width="100%" alt="Admin Dashboard"/>
      <p align="center"><b>Admin Dashboard</b></p>
    </td>
  </tr>
</table>

---

## ✨ Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication using HTTP-only cookies
- Password hashing with bcrypt
- Protected routes
- Role-based access control

### 🎧 User Features
- Browse available music
- Play music
- View albums and songs
- Access the music player

### 🎤 Artist Features
- Dedicated artist dashboard
- Upload music
- Create albums
- Manage uploaded music

### 🛡️ Admin Features
- Dedicated admin dashboard
- View registered users
- Manage user roles
- Promote users to artists

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- React Router
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS

### File Storage
- ImageKit

---

## 📁 Project Structure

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
├── screenshots/
│   ├── home.png
│   ├── login.png
│   ├── register.png
│   ├── artist-dashboard.png
│   └── admin-dashboard.png
│
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kesaribyte/spotify.git
cd spotify
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Add any other environment variables required by your backend configuration.

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔗 API Routes

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/logout` | Logout |

### Music

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/music/upload` | Upload music |
| POST | `/api/music/album` | Create album |
| GET | `/api/music` | Get music |
| GET | `/api/music/albums` | Get albums |
| GET | `/api/music/my-music` | Get artist's music |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/users` | Get all users |
| PATCH | `/api/admin/users/:userId/role` | Update user role |

---

## 🔒 Environment Variables and Security

- Never upload your `.env` file to GitHub.
- Never expose your MongoDB credentials.
- Keep your JWT secret private.
- Never expose your ImageKit private key.

---

## 🚀 Future Improvements

- Music search functionality
- Playlists and favourites
- Recently played music
- Improved music player controls
- Responsive mobile design
- Music recommendations

---

## 👨‍💻 Author

**Omraje Nilesh Shitole**

- GitHub: [@kesaribyte](https://github.com/kesaribyte)

---

## 📌 About This Project

This project was developed as a full-stack development learning project to gain practical experience with frontend development, REST APIs, authentication, database management, file uploads, and role-based access control.

## ✨ Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication using HTTP-only cookies
- Password hashing with bcrypt
- Protected routes
- Role-based access control

### 🎧 User Features
- Browse available music
- Play music
- View albums and songs
- Access the music player

### 🎤 Artist Features
- Dedicated artist dashboard
- Upload music
- Create albums
- Manage uploaded music

### 🛡️ Admin Features
- Dedicated admin dashboard
- View registered users
- Manage user roles
- Promote users to artists

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- React Router
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS

### File Storage
- ImageKit

---

## 📁 Project Structure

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
├── screenshots/
│   ├── home.png
│   ├── login.png
│   ├── register.png
│   ├── artist-dashboard.png
│   └── admin-dashboard.png
│
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kesaribyte/spotify.git
cd spotify
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Add any other environment variables required by your backend configuration.

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔗 API Routes

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/logout` | Logout |

### Music

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/music/upload` | Upload music |
| POST | `/api/music/album` | Create album |
| GET | `/api/music` | Get music |
| GET | `/api/music/albums` | Get albums |
| GET | `/api/music/my-music` | Get artist's music |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/users` | Get all users |
| PATCH | `/api/admin/users/:userId/role` | Update user role |

---

## 🔒 Environment Variables and Security

- Never upload your `.env` file to GitHub.
- Never expose your MongoDB credentials.
- Keep your JWT secret private.
- Never expose your ImageKit private key.

---

## 🚀 Future Improvements

- Music search functionality
- Playlists and favourites
- Recently played music
- Improved music player controls
- Responsive mobile design
- Music recommendations

---

## 👨‍💻 Author

**Omraje Nilesh Shitole**

- GitHub: [@kesaribyte](https://github.com/kesaribyte)

---

## 📌 About This Project

This project was developed as a full-stack development learning project to gain practical experience with frontend development, REST APIs, authentication, database management, file uploads, and role-based access control.

