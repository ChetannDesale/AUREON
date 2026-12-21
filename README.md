# AUREON – Full-Stack MERN E-Commerce Platform

AUREON is a full-stack e-commerce web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The project demonstrates modern full-stack development concepts, including user authentication, product management, shopping cart functionality, order management, and an administrative dashboard.

## Tech Stack

**Frontend**
- React.js (Create React App)
- Redux Toolkit
- React Router DOM
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

**Integrations**
- Cloudinary – Product image uploads
- Razorpay – Payment integration
- Nodemailer – Email notifications
- Multer – File uploads

## Features

- User registration and login
- JWT-based authentication and protected routes
- Product browsing and filtering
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
AUREON/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ChetannDesale/AUREON.git
cd AUREON
```

### 2. Install Dependencies

```bash
npm run install-all
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add the following configuration and replace the placeholders with your own credentials:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopnest
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_email_password
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**Important:** Never upload your actual `.env` file, passwords, API keys, or other sensitive credentials to GitHub.

### 4. Run the Application

From the project root directory, execute:

```bash
npm run dev
```

The application will be available at:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Available Scripts

| Command | Description |
|---|---|
| `npm run install-all` | Install frontend and backend dependencies |
| `npm run dev` | Run frontend and backend together |
| `npm run build` | Create an optimized frontend production build |
| `npm start` | Start the backend server |
| `npm run start:backend` | Start the backend |
| `npm run start:frontend` | Start the frontend |

## Security

- Environment variables for sensitive configuration
- JWT-based user authentication
- Helmet for HTTP security headers
- Rate limiting for additional API protection
- CORS configuration
- Cloudinary-based image uploads

## Project Disclaimer

AUREON is a personal portfolio and educational project developed to demonstrate full-stack web development skills.

It is not a live commercial store. Actual sales, order fulfillment, refunds, and customer transactions are not offered through this demonstration project.

## Author

**Chetan Vinod Desale**

Full-Stack Developer | Backend Development Enthusiast

- GitHub: https://github.com/ChetannDesale
- LinkedIn: https://www.linkedin.com/in/chetan-desale-4a904a36b/
- Email: desalechetan9997@gmail.com
