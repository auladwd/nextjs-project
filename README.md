# Care.xyz - Baby Sitting & Elderly Care Service Platform

Care.xyz is a comprehensive caregiving web application that allows users to book
trusted baby sitting, elderly care, and sick patient care services. The platform
makes caregiving easy, secure, and accessible.

## 🚀 Features

### Core Features

- **Responsive UI**: Fully responsive design for mobile, tablet, and desktop
- **Authentication**:
  - Email/Password authentication
  - Google Social Login
  - Secure registration with NID, Name, Email, Contact, and Password
  - Password validation (min 6 chars, 1 uppercase, 1 lowercase)
  - Auth state persistence on page reload
- **Services**:
  - Baby Care
  - Elderly Care
  - Sick Patient Care
- **Booking System**:
  - Select duration (hours/days)
  - Location selection (Division, District, City, Area, Address)
  - Dynamic cost calculation
  - Stripe payment integration
  - Booking saved to MongoDB with default "Pending" status
- **My Bookings**: View all bookings with service details, location, cost, and
  status
- **SEO Optimized**: Metadata implementation for all pages

### Pages & Routes

- `/` - Home page with hero, about, services overview, and CTA
- `/service/[id]` - Service detail page
- `/booking/[service_id]` - Booking page (protected)
- `/login` - Login page with redirect support
- `/register` - Registration page with validation
- `/my-bookings` - My bookings page (protected)
- Custom 404 page

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript (No TypeScript)
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Authentication
- **Database**: MongoDB Atlas
- **Payment**: Stripe Payment Gateway
- **API**: Next.js API Routes

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- Firebase project with Authentication enabled
- MongoDB Atlas account and cluster
- Stripe account (for payment processing)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── bookings/      # Bookings CRUD
│   │   └── create-payment-intent/  # Stripe payment
│   ├── booking/           # Booking pages
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── service/           # Service detail pages
│   ├── my-bookings/       # My bookings page
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   ├── not-found.js       # 404 page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── PrivateRoute.js
│   └── BookServiceButton.js
├── contexts/              # React contexts
│   └── AuthContext.js    # Authentication context
└── lib/                   # Utility libraries
    ├── firebase.js        # Firebase config
    ├── mongodb.js         # MongoDB connection
    ├── services.js        # Services data
    └── utils.js           # Utility functions
```

## 🔐 Security Features

- Private routes protection using `PrivateRoute` component
- No secrets exposed in client-side code
- Server-side API routes for sensitive operations
- Environment variables for all configuration
- Firebase Authentication for secure user management

## 💳 Payment Testing

For Stripe test mode, use these test card numbers:

- **Card Number**: 4242 4242 4242 4242
- **Expiry**: Any future date
- **CVC**: Any 3 digits
- **ZIP**: Any 5 digits

## 📊 Database Schema

### Bookings Collection

## 🎨 Styling

The project uses Tailwind CSS with a custom color scheme:

- Primary color: Blue (primary-600)
- Responsive breakpoints: sm, md, lg
- Custom utility classes in `globals.css`

Alhamdullah

**Built with ❤️ using Next.js App Router**
