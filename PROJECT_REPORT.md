# Project Report: Job Board Platform

## 1. Project Overview

This project is a job board platform built using Next.js (version 15.2.4) and React (version 19) with TypeScript. It provides a web application where users can register as job seekers, employers, or admins. Employers can post job listings, and job seekers can browse and apply for jobs. Admins have control over managing users, companies, and jobs.

The project uses modern web development technologies and libraries to deliver a responsive, accessible, and feature-rich user experience.

---

## 2. Database Models

The project uses a PostgreSQL database with the following main tables and corresponding TypeScript interfaces:

- **Users**: Stores user accounts with roles (`job_seeker`, `employer`, `admin`), contact information, and profile details.
- **Companies**: Represents companies created by users (employers), including company details like name, description, website, industry, size, and location.
- **Jobs**: Job postings linked to companies and posted by users. Includes job title, description, requirements, salary range, job type, experience level, location, remote option, skills, and status.
- **Applications**: Job applications submitted by users for jobs, including cover letters, resume URLs, and application status.
- **Job Seeker Profiles**: Extended profiles for job seekers with bio, skills, experience years, education, resume, portfolio, and social links.

These models are defined both in the database schema (`scripts/01-create-tables.sql`) and in TypeScript interfaces (`lib/auth.ts`).

---

## 3. Modules and Pages

The application is organized into several main modules/pages under the `app/` directory:

- **admin/**: Admin panel for managing users, companies, and jobs.
- **companies/**: Pages related to company profiles and listings.
- **dashboard/**: User dashboard with personalized information.
- **employer/**: Employer-specific pages including job postings and applications.
- **jobs/**: Job listings and job detail pages.
- **login/**: User login page.
- **profile/**: User profile management.
- **register/**: User registration page.

Each module contains relevant React components and pages to handle its functionality.

---

## 4. Tools and Libraries

The project uses the following main tools and libraries:

- **Next.js**: React framework for server-side rendering and routing.
- **React**: UI library for building user interfaces.
- **TypeScript**: Typed superset of JavaScript for improved developer experience.
- **TailwindCSS**: Utility-first CSS framework for styling.
- **Radix UI**: Accessible UI primitives for React (accordion, dialogs, menus, etc.).
- **react-hook-form**: Form management library.
- **zod**: Schema validation library.
- **lucide-react**: Icon library.
- **recharts**: Charting library.
- **embla-carousel-react**: Carousel component.
- **sonner**: Toast notifications.
- **vaul**: Possibly for secure storage or authentication (based on dependency).
- **clsx** and **tailwind-merge**: Utilities for managing CSS class names.

Development dependencies include TypeScript, PostCSS, TailwindCSS plugins, and type definitions.

---

## 5. Setup Instructions

To set up the project locally, follow these steps:

1. Ensure you have Node.js installed (recommended version compatible with Next.js 15).
2. Clone the repository and navigate to the project directory.
3. Install dependencies using your preferred package manager (npm, yarn, or pnpm). For example, using npm:

   ```bash
   npm install
   ```

4. Set up the database by running the SQL scripts located in the `scripts/` directory:

   - `01-create-tables.sql` to create the database schema.
   - `02-seed-data.sql` to insert sample data.

   Ensure you have a PostgreSQL database running and configured accordingly.

5. Configure any environment variables if required (not detailed in the current files).

---

## 6. Running the Project

Use the following npm scripts to run the project:

- **Development server**:

  ```bash
  npm run dev
  ```

  Starts the Next.js development server with hot reloading.

- **Build for production**:

  ```bash
  npm run build
  ```

  Builds the application for production deployment.

- **Start production server**:

  ```bash
  npm run start
  ```

  Starts the Next.js server in production mode.

- **Linting**:

  ```bash
  npm run lint
  ```

  Runs ESLint to check for code quality issues.

---

This report provides a comprehensive overview of the project structure, models, modules, tools, and setup instructions to help developers understand and work with the codebase effectively.
