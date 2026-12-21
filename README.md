# AUREON â€“ Full-Stack MERN E-Commerce Platform

AUREON is a full-stack e-commerce application built using the MERN stack. It provides product browsing, shopping cart functionality, user authentication, order management, and an admin dashboard.

## Tech Stack

**Frontend**
- React.js (Create React App)
- Redux Toolkit
- React Router DOM
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB and Mongoose
- JSON Web Token (JWT) authentication

**Integrations**
- Cloudinary for product image uploads
- Razorpay payment integration
- Nodemailer for email notifications
- Multer for handling file uploads

## Features

- User registration and login
- JWT-based authentication and protected routes
- Product browsing and product filtering
- Shopping cart management
- Order placement and order management
- User profile and order history
- Admin dashboard
- Admin product, order, and user management
- Product image uploads using Cloudinary
- Razorpay payment integration
- Responsive user interface

## Project Structure

```text
aureon-ecommerce/
|
|-- backend/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- utils/
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |-- package.json
|
|-- .gitignore
|-- package.json
|-- README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd aureon-ecommerce
```

### 2. Install dependencies

```bash
npm run install-all
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory.

Add the following configuration and replace the placeholder values with your own credentials:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

MONGO_URI=mongodb://127.0.0.1:27017/shopnest

JWT_SECRET=your_secure_random_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

GMAIL_USER=your_gmail_address
GMAIL_PASS=your_gmail_app_password
```

**Important:** Keep your actual `.env` file private. Never commit API keys, passwords, or other credentials to GitHub.

### 4. Run the application

From the project root directory:

```bash
npm run dev
```

The application will run at:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Available Scripts

| Command | Description |
|---|---|
| `npm run install-all` | Install all project dependencies |
| `npm run dev` | Run frontend and backend together |
| `npm run build` | Build the frontend for production |
| `npm start` | Start the backend server |
| `npm run start:backend` | Start the backend in development mode |
| `npm run start:frontend` | Start the frontend development server |

## Security

- Environment variables are used for sensitive configuration.
- JWT is used for authentication.
- Helmet provides HTTP security headers.
- Rate limiting helps protect authentication routes.
- CORS is configured to allow approved frontend origins.
- Uploaded images are handled through Cloudinary.

## Acknowledgement

This project was originally based on the ShopNest repository by [ShivaMani02](https://github.com/ShivaMani02/aureon-ecommerce), and has been customized and extended during development.

## Author

**Chetan Desale**
