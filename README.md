# CodeZilla Store - Full-Stack MERN E-commerce Platform

![CodeZilla Store Banner](https://user-images.githubusercontent.com/810438/218338139-46345725-5193-4670-8703-d3433715f05d.png) 

Welcome to CodeZilla Store, a complete e-commerce solution built with the MERN stack (MongoDB, Express.js, React, Node.js). This project serves as a practical, real-world example of a modern web application, featuring a secure backend API and a responsive, interactive frontend.

This repository is designed to be a learning resource, providing a clear and well-structured codebase that demonstrates best practices for building and deploying full-stack applications.

---

## ✨ Features

-   **Complete E-commerce Flow:** Browse products, add to cart, and complete purchases.
-   **User Authentication:** Secure user registration and login using JSON Web Tokens (JWT).
-   **Shopping Cart:** Persistent cart functionality for both guests (localStorage) and logged-in users (database).
-   **Payment Integration:** Real payment processing using the **Stripe** API.
-   **Admin Dashboard:** A dedicated interface for admins to manage products, categories, and view all user orders.
-   **Product Management:** Admins can create, update, and delete products and categories.
-   **Order Management:** Users can view their order history, and admins can update order statuses.
-   **Search & Filtering:** Users can search for products and filter them by category.
-   **Image Uploads:** Admins can upload product images, which are handled by the backend.

---

## 🛠️ Tech Stack

This project is divided into two main parts: the backend server and the frontend client.

| Area      | Technology                                                                                             |
| :-------- | :----------------------------------------------------------------------------------------------------- |
| **Backend** | **Node.js**, **Express.js**, **MongoDB** (with **Mongoose**), **JWT**, **Bcrypt.js**, **Multer**, **Stripe** |
| **Frontend**| **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **Axios**, **React Icons**      |

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   **Node.js** (v18.x or later recommended)
-   **npm** (v9.x or later)
-   **MongoDB** (You can install it locally or use a cloud service like [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/codezilla-store-MERN.git
    cd codezilla-store-MERN
    ```

2.  **Setup the Backend:**

    ```bash
    # Navigate to the server directory
    cd server

    # Install dependencies
    npm install

    # Create a .env file from the example
    cp .env.example .env
    ```

    Now, open `server/.env` and fill in the required environment variables:

    ```env
    PORT=5000
    NODE_ENV=development
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_jwt_key
    CLIENT_URL=http://localhost:5173
    STRIPE_SECRET_KEY=your_stripe_secret_key
    ```

3.  **Setup the Frontend:**

    ```bash
    # Navigate back to the root directory
    cd ..

    # Install dependencies
    npm install

    # Create a .env file for the frontend
    touch .env
    ```

    Now, open the new `.env` file in the root directory and add the backend API URL:

    ```env
    VITE_API_URL=http://localhost:5000/api
    ```

---

## 📜 Available Scripts

To run the project, you will need to open two separate terminal windows: one for the backend and one for the frontend.

### Backend Server

```bash
# Navigate to the server directory
cd server

# Run the server in development mode (with hot-reloading)
npm run dev

# Run the server in production mode
npm run start

# (Optional) Seed the database with sample data
npm run seed
```

### Frontend Client

```bash
# In the root project directory

# Run the frontend development server
npm run dev

# Build the frontend for production
npm run build
```

Once both are running, you can access the application at `http://localhost:5173`.

---

## 📁 Project Structure Overview

```
.
├── server/              # Backend (Node.js + Express)
│   ├── config/          # Database connection
│   ├── controllers/     # Application logic
│   ├── middleware/      # Request handlers (e.g., auth)
│   ├── models/          # Mongoose data schemas
│   ├── routes/          # API endpoints
│   └── server.js        # Main server entry point
│
└── src/                 # Frontend (React)
    ├── components/      # Reusable UI components
    ├── context/         # Global state management (Auth, Cart)
    ├── pages/           # Application pages
    ├── utils/           # Utility functions (e.g., api connector)
    └── App.tsx          # Main application component with routing
```

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improving this project, please feel free to fork the repository and submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📄 License

This project is distributed under the MIT License. See `LICENSE` for more information.