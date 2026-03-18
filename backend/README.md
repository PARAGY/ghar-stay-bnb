# Airbnb Clone Backend

This is the REST API backend for an Airbnb-style vacation rental platform, built with **Node.js, Express, and MongoDB**.

## Features Supported
- **Authentication**: JWT based auth with encrypted passwords (bcrypt)
- **Role-Based Access Control**: Guest, Host, and Admin roles.
- **Properties**: Full CRUD with advanced filtering (price, location, amenities, guests) and pagination.
- **Media Uploads**: Integrated with `multer` and `cloudinary` for seamless image housing.
- **Bookings**: Advanced date collision validation to prevent double booking.
- **Payments**: Integrated with Stripe Checkout Sessions and webhooks.
- **Reviews**: Guests can add reviews to past stays. Auto-updates property average rating.
- **Wishlist**: Users can save/toggle favorite properties. 
- **Admin**: System-wide analytics and user management.

## Tech Stack
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT)
- Stripe (Payments)
- Cloudinary (Image Uploads)
- Swagger (API Documentation)
- Docker (Containerization)

## Getting Started Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your connection strings and API keys (MongoDB server, Cloudinary, Stripe, etc).
   ```bash
   cp .env.example .env
   ```

3. Run the development server
   ```bash
   npm run dev
   ```

## Interactive API Documentation
Once the server is running, navigate to:
`http://localhost:5000/api-docs`
Swagger UI will provide interactive, executable documentation for every route in the system.

## Docker Deployment
To build and run with Docker:
```bash
docker build -t airbnb-backend .
docker run -p 5000:5000 -d airbnb-backend
```
