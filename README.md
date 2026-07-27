# Event Registration System

A full-stack, modern event registration platform built with Next.js, React, and MongoDB. This application provides a comprehensive solution for managing events, handling user registrations, and showcasing event galleries.

## 🌟 Features

- **Event Management**: View and list upcoming events with detailed descriptions and dates.
- **User Registration**: Easy-to-use registration forms for users to sign up for events.
- **Admin Dashboard**: A dedicated admin panel to manage events, registrations, and user inquiries.
- **Authentication**: Secure JWT-based authentication for admin routes using `jose` and `bcryptjs`.
- **Contact Form**: Integrated contact functionality to allow users to send inquiries.
- **Event Gallery**: A showcase of past events and memorable moments.
- **Responsive Design**: Beautiful and responsive UI built with pure CSS modules.

## 🛠️ Tech Stack

- **Frontend**: Next.js 16.2, React 19, CSS Modules
- **Backend**: Next.js API Routes (App Router)
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (`jose`), Password Hashing (`bcryptjs`)

## 📂 Project Structure

```text
├── app/                  # Next.js App Router pages and API routes
│   ├── admin/            # Admin dashboard and management pages
│   ├── api/              # Backend API endpoints
│   ├── contact/          # Contact page
│   ├── events/           # Events listing and details
│   ├── gallery/          # Image gallery
│   └── register/         # Event registration pages
├── components/           # Reusable UI components (Navbar, Footer, EventCard, etc.)
├── lib/                  # Utility functions, database connection, and auth logic
│   └── models/           # Mongoose schemas (Event, Registration, Contact)
├── public/               # Static assets (images, fonts, etc.)
└── .env.local            # Environment variables (not tracked in git)
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB Database (Local or MongoDB Atlas)

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd event-registration-system
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root directory and configure the following variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   # Add any other required environment variables
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open the Application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to catch and fix issues.
