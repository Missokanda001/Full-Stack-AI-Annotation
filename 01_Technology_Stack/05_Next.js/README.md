# Next.js

## Overview

This chapter introduces Next.js, a React-based framework for developing full-stack web applications. It builds upon the concepts covered in the previous chapters, including Node.js, modern JavaScript, TypeScript, Express.js, and React.

The practical exercise introduces the migration of an Express.js application to Next.js and demonstrates how file-based routing simplifies web application development.

## Learning Objectives

- Understand the role of Next.js in full-stack development.
- Initialize and configure a Next.js application.
- Understand the default project structure.
- Differentiate between the App Router and Pages Router.
- Understand dependencies and development dependencies.
- Create pages using TypeScript and React components.
- Implement file-based routing.
- Understand API routes.
- Explore global and component-level CSS.
- Understand different rendering strategies.
- Explore the migration of Express.js applications to Next.js.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Next.js | Full-stack application framework |
| React | User interface development |
| React DOM | Rendering React components |
| TypeScript | Static type checking |
| Tailwind CSS | Utility-based styling |
| ESLint | Code quality and static analysis |
| npm | Package and dependency management |
| Turbopack | Development and build tooling |

## Key Concepts

### 1. TypeScript and TSX

The `.tsx` file extension allows developers to combine TypeScript with JSX syntax when creating React components.

### 2. Dependencies and Development Dependencies

Dependencies provide the libraries required by the application, including Next.js, React, and React DOM.

Development dependencies provide tools for development, type checking, styling, linting, and building the application.

### 3. File-Based Routing

Next.js automatically creates routes based on the files within its routing directories.

Using the Pages Router:

| File | URL |
|---|---|
| pages/index.tsx | / |
| pages/hello.tsx | /hello |
| pages/api/names.ts | /api/names, when implemented |

Unlike Express.js, Next.js does not require manually registering each page route.

### 4. App Router and Pages Router

The generated project initially uses the App Router. For compatibility with the textbook exercise, the original app directory was preserved as app_backup, and the Pages Router was introduced.

### 5. Styling

Next.js supports multiple styling approaches, including global CSS, CSS Modules, and Tailwind CSS.

### 6. Rendering Strategies

The chapter introduces:

- Client-Side Rendering (CSR)
- Server-Side Rendering (SSR)
- Static Site Generation (SSG)
- Incremental Static Regeneration (ISR)

These approaches provide different trade-offs in performance, interactivity, and content freshness.


Start the development server:

    npm.cmd run dev

Open the application at:

    http://localhost:3000

## Available Commands

| Command | Purpose |
|---|---|
| npm.cmd run dev | Start the development server |
| npm.cmd run build | Create a production build |
| npm.cmd start | Run the production application |
| npm.cmd run lint | Check code quality |

## Practical Results

- Successfully initialized the Next.js application.
- Installed dependencies and development dependencies.
- Explored the generated project structure.
- Created and rendered a custom homepage.
- Configured the Pages Router.
- Successfully implemented and tested the /hello route.
- Observed and resolved a 404 routing error.
- Explored the transition from Express.js routing to Next.js file-based routing.

## Application Output

Homepage:

    Hello World!
    Welcome to my first Next.js application.

Hello route:

    Hello World!

## Relevance to the Full-Stack AI Annotation Project

Next.js provides a foundation for developing an AI-powered image annotation platform by supporting:

- Interactive annotation interfaces.
- Image upload and visualization.
- User dashboards.
- Backend API integration.
- Communication with Python-based AI services.
- Visualization of defect detection and localization results.

## Chapter Status

Core page-routing exercise completed. API route migration and production build verification remain to be confirmed.

## References

- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- TypeScript Documentation: https://www.typescriptlang.org/docs/
