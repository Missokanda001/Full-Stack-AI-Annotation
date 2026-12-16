# Food Finder Application

A full-stack restaurant discovery and wishlist application built with Next.js, React, TypeScript, MongoDB and GraphQL.

## 1. Project Overview

Food Finder allows users to discover restaurants, explore restaurant details, create accounts, authenticate securely and maintain personalized wishlists.

The application is developed as part of a structured full-stack development project, covering frontend development, backend services, database integration, authentication and API development.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 13.1.1 | Full-stack React framework |
| React 18.2.0 | User interface |
| TypeScript 4.9.4 | Static typing |
| MongoDB | Database |
| Mongoose 6.8.1 | Database modeling and queries |
| GraphQL 16.6.0 | API query language |
| Apollo Server 4 | GraphQL server |
| NextAuth 4 | Authentication |
| bcryptjs | Password hashing |
| Nodemailer | Email delivery |
| Jest 29 | Testing |
| Docker | Containerized development environment |

## 3. Application Architecture

The application follows a modular architecture:

- **Frontend:** Next.js pages and reusable React components.
- **Authentication:** Registration, sign-in, email verification and password recovery.
- **Backend:** Next.js API routes and GraphQL integration.
- **Database:** MongoDB with Mongoose models, schemas and services.
- **Email:** Nodemailer-based email delivery.
- **Testing:** Jest and React Testing Library.

## 4. Project Structure

```text
foodfinder-application/
│
├── __tests__/
│
├── components/
│   ├── button/
│   ├── header/
│   ├── layout/
│   ├── location-details/
│   ├── locations-list/
│   └── locations-list-item/
│
├── graphql/
│   └── locations/
│
├── lib/
│   └── email/
│
├── middleware/
│   ├── auth-guard.ts
│   └── db-connect.ts
│
├── mongoose/
│   ├── locations/
│   └── users/
│
├── pages/
│   ├── api/
│   │   ├── auth/
│   │   ├── graphql.ts
│   │   └── test-middleware.ts
│   ├── auth/
│   ├── list/
│   ├── location/
│   └── index.tsx
│
├── public/
├── styles/
│
├── .env.local
├── .gitignore
├── jest.config.js
├── next.config.js
├── package.json
├── package-lock.json
└── tsconfig.json
```

## 5. Authentication and User Management

The application includes:

- User registration.
- Password hashing using bcryptjs.
- User sign-in and authentication using NextAuth.
- GitHub OAuth configuration.
- Email verification.
- Forgot-password functionality.
- Secure password reset using email-based reset tokens.
- Authentication middleware and protected routes.

### Authentication API Routes

```text
/api/auth/register
/api/auth/verify-email
/api/auth/forgot-password
/api/auth/reset-password
/api/auth/[...nextauth]
```

## 6. Database Integration

MongoDB is used to store application data.

Mongoose provides:

- Database connection management.
- User and location schemas.
- Database models.
- Location retrieval and filtering.
- Wishlist updates.
- CRUD operations.

The database connection is managed through a reusable connection module to avoid unnecessary connections during Next.js development and hot reloads.

## 7. Environment Configuration

Create a `.env.local` file in the application root.

The application references the following environment variables:

| Variable | Purpose |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `NEXTAUTH_URL` | Application authentication URL |
| `EMAIL_PROVIDER` | Email provider configuration |
| `EMAIL_FROM` | Sender email address |
| `GMAIL_USER` | Gmail account |
| `GMAIL_APP_PASSWORD` | Gmail application password |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP server port |
| `SMTP_SECURE` | SMTP security configuration |
| `SMTP_USER` | SMTP username |
| `SMTP_PASSWORD` | SMTP password |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |

Configure the variables according to your MongoDB deployment and selected email provider.

For Docker-based development, use the MongoDB service hostname when connecting from another container. For local execution, use the appropriate localhost address and published database port.

**Important:** Never commit `.env.local`, passwords, OAuth secrets or other credentials to GitHub.

## 8. Installation and Setup

### Prerequisites

- Node.js and npm.
- MongoDB instance.
- Git.
- Docker and Docker Compose (for containerized development).

### Install dependencies

```bash
npm ci
```

### Configure environment variables

Create `.env.local` and provide the required configuration.

### Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## 9. Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run start` | Start production server |
| `npm run lint` | Run Next.js linting |
| `npm test` | Run Jest tests |
| `npm run testWatch` | Run tests in watch mode |

## 10. Testing

Jest is configured for application testing.

The project includes tests for selected UI components and authentication-related functionality.

Run:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

Build the application:

```bash
npm run build
```

## 11. Development Progress

The following functionality has been implemented in the current project:

- [x] Next.js application initialization.
- [x] Restaurant listing interface.
- [x] Restaurant detail and wishlist components.
- [x] MongoDB and Mongoose integration.
- [x] User data models and schemas.
- [x] User registration.
- [x] User authentication.
- [x] Email verification.
- [x] Forgot-password workflow.
- [x] Password reset workflow.
- [x] Authentication-related API routes.
- [x] GraphQL integration and location services.
- [ ] Complete verification of middleware implementation and database services.
- [ ] Further integration and testing of the complete application.

## 12. Future Development

Further development will focus on:

- Improving backend middleware.
- Strengthening API validation and error handling.
- Expanding automated tests.
- Improving application security.
- Refining the user experience.
- Preparing the application for production deployment.

---

**Project:** Food Finder Application
**Version:** 1.0.0
**Framework:** Next.js 13.1.1
**Repository:** Full-Stack-AI-Annotation
