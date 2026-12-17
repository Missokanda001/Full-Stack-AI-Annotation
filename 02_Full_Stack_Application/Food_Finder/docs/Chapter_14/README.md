# 14 — Building the Frontend

## 1. Overview

This chapter focuses on building the Food Finder frontend using Next.js, React, TypeScript, and CSS Modules.

The existing implementation was reviewed, validated, and tested while preserving previously implemented functionality.

## 2. Learning Objectives

- Building reusable React components.
- Passing typed data through props.
- Static Site Generation (SSG).
- Server-Side Rendering (SSR).
- Dynamic routing in Next.js.
- Responsive design using CSS media queries.
- Frontend integration with MongoDB and GraphQL.
- TypeScript, ESLint, and production build validation.

## 3. Technologies Used

- Next.js
- React
- TypeScript 4.9.4
- CSS Modules
- MongoDB and Mongoose
- GraphQL and Apollo Server
- NextAuth.js
- Docker
- WSL Ubuntu

## 4. Frontend Components

| Component | Responsibility |
|---|---|
| LocationsListItem | Displays an individual restaurant |
| LocationsList | Renders a collection of restaurants |
| LocationDetail | Displays restaurant information |
| Logo | Provides homepage navigation |
| Header | Provides shared navigation |
| Layout | Provides a consistent page structure |
| Button | Provides reusable interactive controls |
| AuthElement | Displays authentication controls |

## 5. Rendering Strategies

### Static Site Generation (SSG)

The homepage uses `getStaticProps()` to retrieve restaurant documents from MongoDB and generate static HTML at build time.

### Server-Side Rendering (SSR)

The restaurant details and wishlist pages use `getServerSideProps()` to retrieve fresh data on each page request.

### Dynamic Routing

The application supports:

- `/location/[locationId]`
- `/list/[userId]`

Invalid restaurant identifiers return the Next.js 404 page.

## 6. Responsive Design

The application uses a CSS breakpoint of 600 pixels.

| Property | Mobile | Desktop |
|---|---|---|
| Logo width | 119px | 169px |
| Logo height | 35px | 50px |
| Layout direction | Column | Row |
| Horizontal padding | 16px | 32px |

Mobile testing was conducted using Chrome DevTools with the iPhone 16 Pro Max emulator at 440 × 956 CSS pixels.

## 7. Functional Testing

| Test | Result |
|---|---|
| Desktop homepage | Passed |
| Restaurant details: ID 56018 | Passed |
| Restaurant details: ID 62432 | Passed |
| Invalid restaurant ID | Passed |
| Mobile homepage | Passed |
| Mobile restaurant details | Passed |
| Mobile wishlist | Passed |
| Wishlist addition | Passed |
| TypeScript validation | Passed |
| ESLint validation | Passed |
| Production build | Passed |


Both validation stages completed successfully.

## 11. Known Limitations and Future Improvements

- Update the outdated Browserslist database.
- Review the Mongoose strictQuery deprecation warning.
- Improve GraphQL mutation error handling.
- Improve button accessibility.
- Distinguish database failures from genuine 404 errors.
- Review wishlist privacy requirements.
- Replace interpolated GraphQL arguments with variables.

## 12. Lessons Learned

This chapter demonstrated how reusable React components, dynamic routing, responsive CSS, and different rendering strategies can be combined into a functional full-stack application.

Successful development-mode testing does not necessarily guarantee a successful production build. TypeScript, ESLint, and production compilation provide complementary validation stages.

## 13. Conclusion

The application passed TypeScript validation, ESLint validation, and optimized production compilation.

## 14. Visual Documentation

### Desktop Homepage

![Desktop Homepage](screenshots/01-desktop-homepage.png)

### Desktop Restaurant Details

![Restaurant Details](screenshots/02-desktop-location-details.png)

### Invalid Location — 404 Page

![404 Page](screenshots/03-invalid-location-404.png)

### Mobile Homepage

![Mobile Homepage](screenshots/04-mobile-homepage.png)

### Mobile Restaurant Details

![Mobile Restaurant Details](screenshots/05-mobile-location-details.png)

### Mobile Wishlist

![Mobile Wishlist](screenshots/06-mobile-wishlist.png)

### Successful Production Build

![Production Build](screenshots/07-production-build.png)
