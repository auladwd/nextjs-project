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

## 🔧 Installation & Setup

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=care_xyz

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password
   - Enable Google (configure OAuth consent screen)
4. Copy your Firebase config values to `.env.local`

### 4. MongoDB Setup

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to `.env.local`
6. The database name should be `care_xyz`

### 5. Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the Dashboard
3. Add them to `.env.local`
4. For testing, use test mode keys

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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

```javascript
{
  userEmail: String,
  serviceName: String,
  duration: String,        // e.g., "2 hours" or "3 days"
  location: {
    division: String,
    district: String,
    city: String,
    area: String,
    address: String
  },
  totalCost: Number,
  status: String,          // "Pending" | "Confirmed" | "Completed" | "Cancelled"
  paymentIntentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Styling

The project uses Tailwind CSS with a custom color scheme:

- Primary color: Blue (primary-600)
- Responsive breakpoints: sm, md, lg
- Custom utility classes in `globals.css`

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables for Production

Make sure to set all environment variables in your hosting platform:

- Vercel: Add variables in Project Settings > Environment Variables
- Other platforms: Follow their respective documentation

## 📝 Notes

- The booking status defaults to "Pending" after successful payment
- Location selection is hierarchical (Division → District → City → Area →
  Address)
- Cost is calculated dynamically based on duration and base price
- Auth state persists across page reloads using Firebase onAuthStateChanged

## 🔮 Future Enhancements (Optional)

- Admin Dashboard (`/admin`) to view and update all bookings
- Email invoice using Nodemailer
- Real-time booking status updates
- Caregiver profiles and ratings
- Push notifications

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### Firebase Authentication Issues

- Ensure all Firebase environment variables are set correctly
- Check that Email/Password and Google sign-in methods are enabled
- Verify Firebase project settings

### MongoDB Connection Issues

- Check your connection string format
- Ensure IP whitelist includes your IP
- Verify database user credentials

### Stripe Payment Issues

- Use test mode keys for development
- Check Stripe dashboard for payment logs
- Verify API keys are correct

---

Alhamdullah

**Built with ❤️ using Next.js App Router**
