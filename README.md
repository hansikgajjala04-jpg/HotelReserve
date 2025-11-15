# Hotel Table Booking Website

A complete full-stack hotel table booking system with user/admin authentication, PostgreSQL database, and modern UI.

## Features

- **User Authentication**: Secure signup and login with bcrypt password hashing
- **Admin Portal**: Separate admin login with dashboard to manage bookings and users
- **Table Booking System**: Interactive booking interface with date/time selection
- **Real-time Data**: PostgreSQL database with Drizzle ORM
- **Modern UI**: Built with React, TypeScript, Tailwind CSS, and Shadcn UI
- **Secure API**: JWT-based authentication for all protected routes

## Tech Stack

### Frontend
- React 18 with TypeScript
- Wouter for routing
- Tailwind CSS + Shadcn UI components
- TanStack Query for data fetching
- React Hook Form for form management

### Backend
- Node.js + Express
- PostgreSQL (Neon serverless)
- Drizzle ORM for database operations
- Bcrypt for password hashing
- JSON Web Tokens (JWT) for authentication
- Express Validator for input validation

## Database Schema

The application uses three main tables:

### 1. users
```sql
- id (VARCHAR, Primary Key, UUID)
- name (TEXT, NOT NULL)
- email (TEXT, NOT NULL, UNIQUE)
- phone (TEXT, NOT NULL)
- password (TEXT, NOT NULL, hashed)
- role (TEXT, DEFAULT 'user')
```

### 2. admins
```sql
- id (VARCHAR, Primary Key, UUID)
- username (TEXT, NOT NULL, UNIQUE)
- password (TEXT, NOT NULL, hashed)
- role (TEXT, DEFAULT 'admin')
```

### 3. bookings
```sql
- id (VARCHAR, Primary Key, UUID)
- user_id (VARCHAR, Foreign Key -> users.id)
- table_number (TEXT, NOT NULL)
- date (TEXT, NOT NULL)
- time (TEXT, NOT NULL)
- guests (INTEGER, NOT NULL)
- status (TEXT, DEFAULT 'confirmed')
- created_at (TIMESTAMP, DEFAULT NOW())
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database (or use Replit's built-in PostgreSQL)
- npm or yarn

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd <project-directory>

# Install dependencies
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory (or use Replit Secrets):

```env
DATABASE_URL=postgresql://username:password@host:port/database
SESSION_SECRET=your-secret-key-here
```

**Important**: 
- The `DATABASE_URL` should point to your PostgreSQL database
- Change `SESSION_SECRET` to a strong, random string for production

### 3. Database Setup

```bash
# Push the database schema to create tables
npm run db:push

# Initialize the default admin user
npx tsx server/init-admin.ts
```

This will create a default admin account:
- **Username**: `admin`
- **Password**: `admin123`

⚠️ **Security**: Change this password immediately after first login!

### 4. Run the Application

```bash
# Development mode (runs both frontend and backend)
npm run dev
```

The application will be available at `http://localhost:5000`

### 5. Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Default Credentials

### Admin Access
- **URL**: `/admin/login`
- **Username**: `admin`
- **Password**: `admin123` (change this!)

### User Access
- Users need to sign up through `/signup`
- After signup, they can book tables at `/booking`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user (requires auth)

### Bookings
- `GET /api/bookings` - Get user bookings (or all bookings for admin)
- `POST /api/bookings` - Create new booking (users only)
- `DELETE /api/bookings/:id` - Delete booking (owner or admin)

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/bookings` - Get all bookings (admin only)

## Database Management

### View Database (Local)

If running locally with PostgreSQL:

```bash
# Connect to database
psql $DATABASE_URL

# View tables
\dt

# View users
SELECT * FROM users;

# View bookings
SELECT * FROM bookings;

# View admins
SELECT * FROM admins;
```

### View Database (Replit)

1. Open the "Database" tab in Replit
2. Click on your PostgreSQL database
3. Use the query interface to run SQL commands

### Reset Database

```bash
# Warning: This will delete all data!
npm run db:push --force
npx tsx server/init-admin.ts
```

## Project Structure

```
project-root/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/          # Utilities (auth, queryClient)
│   │   └── App.tsx       # Main app component
│   └── index.html
├── server/                # Backend Express application
│   ├── auth.ts           # Authentication utilities
│   ├── db.ts             # Database connection
│   ├── storage.ts        # Database operations
│   ├── routes.ts         # API routes
│   └── index.ts          # Server entry point
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema and types
└── drizzle.config.ts     # Drizzle ORM configuration
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt with 10 salt rounds
- **JWT Authentication**: Secure token-based authentication with 7-day expiration
- **Input Validation**: All API inputs are validated using Zod schemas
- **Role-Based Access**: Separate user and admin roles with protected routes
- **SQL Injection Protection**: Using Drizzle ORM with parameterized queries

## Development

### Adding a New Admin

```bash
# Run the init script to add admin@admin123
npx tsx server/init-admin.ts

# Or manually via database:
psql $DATABASE_URL -c "INSERT INTO admins (username, password) VALUES ('newadmin', '<bcrypt-hashed-password>');"
```

### Database Migrations

When you modify the schema in `shared/schema.ts`:

```bash
# Push changes to database
npm run db:push
```

### TypeScript Checking

```bash
# Type check without building
npm run check
```

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correctly set
- Ensure PostgreSQL is running
- Check database credentials

### Build Errors
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Login Issues
- Clear browser localStorage
- Verify admin user exists in database
- Check JWT_SECRET is set

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
