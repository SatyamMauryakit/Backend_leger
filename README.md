# Backend_leger

A Node.js backend application built with Express.js and MongoDB, featuring authentication functionality.

## 📋 Overview

Backend_leger is a RESTful API backend service that provides user authentication capabilities. The project follows a clean MVC (Model-View-Controller) architecture pattern with separation of concerns across different layers.

## 🚀 Features

- User Authentication (Register, Login, Logout)
- JWT Token-based Authentication
- Cookie-based Session Management
- Password Hashing with bcrypt
- MongoDB Database Integration
- Email Services with Nodemailer
- Environment Configuration

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js v5.2.1
- **Database**: MongoDB (with Mongoose ODM v9.2.0)
- **Authentication**: JWT (jsonwebtoken v9.0.3)
- **Password Hashing**: bcryptjs v3.0.3
- **Email**: Nodemailer v8.0.1
- **Environment Variables**: dotenv v17.2.4
- **Cookie Parsing**: cookie-parser v1.4.7

## 📁 Project Structure

```
Backend_leger/
├── src/
│   ├── app.js              # Express app configuration
│   ├── config/             # Configuration files
│   │   └── db.js          # Database connection
│   ├── controllers/        # Request handlers
│   │   └── auth.controller.js
│   ├── models/            # Database models
│   │   └── user.model.js
│   ├── routes/            # API routes
│   │   └── auth.routes.js
│   └── services/          # Business logic layer
├── server.js              # Application entry point
├── package.json
├── .gitignore
└── README.md
```

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SatyamMauryakit/Backend_leger.git
   cd Backend_leger
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory and add the following variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=3000
   
   # Email Configuration (for Nodemailer)
   EMAIL_HOST=your_email_host
   EMAIL_PORT=your_email_port
   EMAIL_USER=your_email_user
   EMAIL_PASS=your_email_password
   ```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
This will start the server with nodemon for auto-reloading on file changes.

### Production Mode
```bash
npm start
```

The server will start on port 3000 by default.

## 📡 API Endpoints

### Authentication Routes
Base URL: `/api/auth`

- **POST** `/api/auth/register` - Register a new user
- **POST** `/api/auth/login` - User login
- **POST** `/api/auth/logout` - User logout
- Additional auth endpoints as defined in auth.routes.js

## 🗄️ Database

The application uses MongoDB as its database. Make sure you have:
- MongoDB installed locally, or
- A MongoDB Atlas account for cloud database

The database connection is configured in `src/config/db.js`.

## 🔐 Authentication Flow

1. User registers with credentials
2. Password is hashed using bcryptjs before storage
3. Upon login, JWT token is generated
4. Token is sent as HTTP-only cookie
5. Protected routes verify the JWT token
6. Logout clears the authentication cookie

## 📝 Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (to be configured)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**SatyamMauryakit**
- GitHub: [@SatyamMauryakit](https://github.com/SatyamMauryakit)

## 📞 Support

For support, please open an issue in the GitHub repository.

---

⭐ Star this repository if you find it helpful!
```
