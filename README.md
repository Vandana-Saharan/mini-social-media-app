# Mini Social Media Platform

A full-stack social media web application where users can register, log in, create posts, like posts, comment, manage profiles, and follow or unfollow other users.

## Features

* User registration and login
* JWT-based authentication
* View and update user profile
* Create, view, update, and delete posts
* Like and unlike posts
* Add, view, update, and delete comments
* Follow and unfollow users
* View all registered users
* View posts created by a specific user
* Responsive frontend design
* MongoDB Atlas cloud database

## Technologies Used

### Frontend

* HTML
* CSS
* JavaScript
* Fetch API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* CORS
* dotenv

### Database

* MongoDB Atlas

## Project Structure

```text
mini-social-media-app
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── css
│   │   └── style.css
│   ├── js
│   │   ├── app.js
│   │   ├── login.js
│   │   ├── register.js
│   │   ├── feed.js
│   │   ├── profile.js
│   │   └── users.js
│   ├── pages
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── feed.html
│   │   ├── profile.html
│   │   └── users.html
│   └── index.html
│
└── README.md
```

## Backend Setup

Open the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

## Frontend Setup

Open the frontend using Live Server or open the HTML files directly in the browser.

Start with:

```text
frontend/pages/register.html
```

or:

```text
frontend/pages/login.html
```

Make sure the backend is running before using the frontend.

## Main API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

### Users

```text
GET    /api/users
GET    /api/users/me
PUT    /api/users/me
GET    /api/users/:userId
PUT    /api/users/:userId/follow
```

### Posts

```text
GET    /api/posts
POST   /api/posts
GET    /api/posts/user/:userId
PUT    /api/posts/:id
DELETE /api/posts/:id
PUT    /api/posts/:id/like
```

### Comments

```text
GET    /api/comments/:postId
POST   /api/comments/:postId
PUT    /api/comments/:commentId
DELETE /api/comments/:commentId
```

## Authentication

Protected APIs require a JWT token in the request header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Important Notes

* Do not upload the `.env` file to GitHub.
* Keep MongoDB Atlas credentials private.
* Make sure MongoDB Atlas Network Access allows the deployed backend to connect.
* The frontend API URLs must be updated after backend deployment.

## Future Improvements

* Upload profile and post images using Cloudinary
* Add search functionality
* Add pagination for posts
* Add better form validation
* Add notification functionality
* Improve responsive design
* Show proper Follow and Unfollow button states

## Author

Developed as a full-stack web development assignment.
