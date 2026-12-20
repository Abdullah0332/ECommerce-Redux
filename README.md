# ShopIT E-commerce Project

An e-commerce site built with Node.js, Express, MongoDB, React and Redux. It was built while following a course on the ShopIT project.

## Features

- Product list with search, pagination, and filters for price, category and rating
- Product details and reviews
- Cart and shipping details, kept in local storage
- Checkout with Stripe card payment
- Register, log in, update profile and avatar, change and reset password
- Order history and order details
- Admin dashboard for products, orders, users and reviews

## Built with

- Frontend: React, Redux, Redux Thunk, React Router, React Bootstrap, MDB React, Axios, Stripe.js
- Backend: Express, Mongoose, jsonwebtoken, bcryptjs, Cloudinary, Stripe, Nodemailer, express-fileupload

## Project structure

```
backend/
  config/        Example environment file
  controllers/   Auth, product, order and payment handlers
  middlewares/   Login and role checks, error handling
  models/        User, product and order schemas
  routes/        API routes under /api/v1
  utils/         Query features, JWT cookie, email
frontend/src/
  actions/ reducers/ constants/   Redux code
  api/           API calls
  components/    Pages and shared components
```

## Getting started

A MongoDB database and Cloudinary and Stripe accounts are required. Copy `backend/config/config.example.env` to `backend/config/config.env` and fill in the values first.

Backend:

```
cd backend
npm install
npm start
```

Frontend, in a second terminal:

```
cd frontend
npm install
npm start
```

The site opens on `http://localhost:3000`. The frontend calls the API at `http://localhost:5000`, so set `PORT` to 5000.

## Environment variables

| Name | Purpose |
| --- | --- |
| `PORT` | API port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET`, `JWT_EXPIRE_TIME` | Login token key and lifetime |
| `COOKIE_EXPIRES_TIME` | Login cookie lifetime in days |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Image storage |
| `STRIPE_SECRET_KEY`, `STRIPE_API_KEY` | Stripe secret and publishable keys |

The Gmail account for password reset emails is set in `backend/utils/sendEmail.js` and has to be replaced with your own.

## Status and limitations

Learning project from 2021. It uses older library versions.

- The Stripe payment amount is fixed at 50 USD in `paymentController.js` and does not use the cart total.
- New accounts get the `user` role. The first admin has to be set in the database.
