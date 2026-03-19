# Pet Adoption API 🐾

A comprehensive backend API for a Pet Adoption platform built with Node.js, Express, and MongoDB. This API supports multiple user roles (Visitor, User, Admin) and provides functionalities for pet management, user authentication, and adoption application processing.

## 🚀 Features

- **User Authentication**: Secure registration and login using JWT.
- **Pet Management**:
    - Visitors can browse all pets and view individual pet details.
    - Admins can create, update, and delete pet listings.
- **Adoption Applications**:
    - Registered users can submit adoption applications for specific pets.
    - Users can view their own application history.
    - Admins can manage all applications and update their status (Pending, Approved, Rejected).
- **Security**: Role-based access control (RBAC) and protected routes.
- **API Documentation**: Interactive Swagger documentation.

## 🛠️ Tech Stack

- **Node.js**: JavaScript runtime.
- **Express.js**: Web framework.
- **MongoDB & Mongoose**: NoSQL database and ORM.
- **JSON Web Token (JWT)**: For secure authentication.
- **Swagger**: For API documentation.

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB account (local or cloud-based like MongoDB Atlas)

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   - Create a `.env` file in the root directory.
   - You can use the provided `.env.example` as a template.
   ```bash
   cp .env.example .env
   ```
   - Update the variables in `.env` with your MongoDB URI, JWT Secret, and preferred Port.

4. **Run the server**:
   - For development (with nodemon):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```

## 📖 API Documentation

Once the server is running, you can access the interactive API documentation at:
`http://localhost:5000/api-docs` (or your configured port)

## 📡 Endpoints Overview

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login

### Pets
- `GET /api/pets` - Get all pets
- `GET /api/pets/:id` - Get pet details by ID
- `POST /api/pets` - Create a new pet (Admin only)
- `PUT /api/pets/:id` - Update a pet (Admin only)
- `DELETE /api/pets/:id` - Delete a pet (Admin only)

### Adoptions
- `POST /api/adoptions` - Submit an adoption application
- `GET /api/adoptions/my` - View my applications
- `GET /api/adoptions` - View all applications (Admin only)
- `PUT /api/adoptions/:id` - Update application status (Admin only)

## 📄 License

This project is licensed under the ISC License.
