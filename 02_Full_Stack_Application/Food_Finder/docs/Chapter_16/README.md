# Running Automated Tests in Docker

## 1. Overview

This chapter focuses on implementing and validating automated component testing for the Food Finder full-stack application using Jest, React Testing Library, and Docker.

The implementation verifies authentication-dependent interface rendering, snapshot consistency, and compatibility between local and containerized testing environments.

## 2. Learning Objectives

- Configure Jest for a Next.js and TypeScript application.
- Implement automated React component tests.
- Mock authentication and routing dependencies.
- Validate authenticated and unauthenticated interface states.
- Perform snapshot testing.
- Execute automated tests inside Docker.
- Configure Jest watch mode.
- Verify TypeScript compilation and production build stability.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application framework |
| TypeScript | Static type checking |
| Jest 29.3.1 | Automated testing framework |
| React Testing Library 13.4.0 | Component rendering and testing |
| Jest DOM 5.16.5 | DOM-specific assertions |
| Jest Environment JSDOM 29.3.1 | Simulated browser environment |
| NextAuth.js | Authentication and session management |
| Docker Compose | Containerized testing environment |
| WSL Ubuntu | Local development environment |
| MongoDB | Application database |

## 4. Testing Architecture

The testing environment isolates React components from external authentication and routing dependencies.

```text
Food Finder Application
        |
        v
Jest Testing Environment
        |
        +-- Mock NextAuth Session
        |
        +-- Mock Next.js Router
        |
        +-- React Testing Library
        |
        +-- Header Snapshot Tests
        |
        +-- Authentication Component Tests
        |
        v
Automated Test Results
```

This approach enables component testing without requiring live GitHub OAuth authentication or database requests.

## 5. Jest Configuration

The existing Jest configuration integrates Next.js with the JSDOM testing environment.

File: `jest.config.js`

```javascript
const nextJest = require("next/jest");

const createJestConfig = nextJest({
    dir: "./",
});

const customJestConfig = {
    moduleDirectories: ["node_modules", "<rootDir>/"],
    testEnvironment: "jest-environment-jsdom",
};

module.exports = createJestConfig(customJestConfig);
```

The project provides two testing scripts:

- `npm test`: Executes automated tests.
- `npm run testWatch`: Runs Jest in continuous watch mode.

## 6. Test Implementation

The application contains two automated test suites.

### 6.1 Header Snapshot Tests

File: `__tests__/header.snapshot.tsx`

The header component is tested under two authentication states:

- Authenticated user.
- Unauthenticated user.

The rendered component output is compared against existing snapshots to detect unexpected structural changes.

### 6.2 Authentication Component Tests

File: `__tests__/auth-element.snapshop.tsx`

The authentication component tests verify the following interface elements:

| Test case | Expected result |
|---|---|
| Unauthenticated user | Sign in button is displayed |
| Authenticated user greeting | User name is displayed |
| Authenticated user | Sign out button is displayed |
| Authenticated user wishlist | Your wish list link is displayed |

Explicit DOM assertions were introduced using Jest DOM.

```typescript
expect(screen.getByText("Sign in")).toBeInTheDocument();

expect(screen.getByText("test user")).toBeInTheDocument();

expect(screen.getByText("Sign out")).toBeInTheDocument();

expect(screen.getByText("Your wish list")).toBeInTheDocument();
```

## 7. Troubleshooting and Error Resolution

The authentication component depends on the Next.js router through the `useRouter()` hook.

Because Jest renders components independently of the complete Next.js application, the required routing context was unavailable.

### 7.2 Router Mocking

The issue was resolved by introducing a mock implementation of the Next.js router in both test files.

```typescript
jest.mock("next/router", () => ({
    useRouter: () => ({
        pathname: "/",
        route: "/",
        asPath: "/",
        query: {},
        push: jest.fn(),
    }),
}));
```

The existing NextAuth session mock was retained.

```typescript
jest.mock("next-auth/react");
```

This correction resolved the routing dependency without modifying the production authentication component or disabling authentication.

## 8. Docker Testing Environment

The existing Docker Compose configuration includes a dedicated Jest testing service.

| Container | Responsibility |
|---|---|
| foodfinder-backend | MongoDB database |
| foodfinder-jest | Automated component testing |
| foodfinder-mailpit | Development email testing |
| foodfinder-application | Next.js application service |

The Jest container uses the `node:lts-alpine` image.

Automated tests were executed directly inside the running container using:

```bash
docker compose exec jest npm test -- --runInBand --ci --watch=false
```

The Jest container was subsequently restarted to verify successful execution in watch mode.

```bash
docker compose restart jest
docker compose logs --since=2m --tail=40 jest
```

All six tests and both snapshots passed during watch-mode startup.

## 9. Experimental Results

### 9.1 Before and After Router Mocking

| Metric | Initial execution | After correction |
|---|---:|---:|
| Total test suites | 2 | 2 |
| Passed test suites | 0 | 2 |
| Failed test suites | 2 | 0 |
| Total tests | 6 | 6 |
| Passed tests | 0 | 6 |
| Failed tests | 6 | 0 |
| Test pass rate | 0% | 100% |

### 9.2 Execution Environment Comparison

| Metric | Local WSL | Docker |
|---|---:|---:|
| Passed test suites | 2/2 | 2/2 |
| Passed tests | 6/6 | 6/6 |
| Passed snapshots | 2/2 | 2/2 |
| Execution time | 13.543 s | 13.666 s |
| Test pass rate | 100% | 100% |

These measurements were recorded after introducing router mocking and before enhancing the authentication assertions.

Following the assertion enhancement, local CI-mode testing passed all six tests and both snapshots in 17.086 seconds, with exit code 0.

Docker watch-mode startup also completed successfully in 6.279 seconds before the assertion enhancement.

Execution times represent individual observed runs rather than a systematic performance benchmark.

## 10. TypeScript and Production Build Validation

TypeScript validation was performed using:

```bash
npx --no-install tsc --noEmit
```

Result: Successful, exit code 0.

The optimized production build was generated using:

```bash
npm run build
```

Result: Successful, exit code 0.

### Production Build Results

| Metric | Result |
|---|---|
| TypeScript validation | Passed |
| Production compilation | Passed |
| Static page generation | 7/7 |
| Shared first-load JavaScript | 90 kB |
| Production build exit code | 0 |

### Frontend Bundle Sizes

| Route | Page size | First Load JS |
|---|---:|---:|
| Homepage | 696 B | 89.8 kB |
| Location details | 1.09 kB | 90.2 kB |
| User wishlist | 848 B | 90.0 kB |
| Sign in | 1.54 kB | 90.6 kB |
| Register | 1.40 kB | 90.5 kB |
| Forgot password | 1.38 kB | 90.5 kB |
| Reset password | 1.66 kB | 90.8 kB |
| 404 page | 179 B | 89.3 kB |

## 11. Reproducibility

Execute the following commands from the Food Finder application directory.

### Local Automated Testing

```bash
npm test -- --runInBand --ci --watch=false
```

### TypeScript Validation

```bash
npx --no-install tsc --noEmit
```

### Production Build

```bash
npm run build
```

From the Food Finder Docker Compose directory, execute:

### Containerized Automated Testing

```bash
docker compose exec -T jest npm test -- --runInBand --ci --watch=false
```

### Docker Container Status

```bash
docker compose ps
```

### Jest Watch-Mode Logs

```bash
docker compose logs --tail=40 jest
```

## 12. Limitations and Future Improvements

- The six automated tests cover selected header and authentication interface behaviors rather than the entire application.
- A 100% test pass rate does not imply 100% code coverage.
- Authentication and routing dependencies are mocked; live OAuth behavior is not evaluated by these component tests.
- Automatic detection of host filesystem changes by Docker watch mode requires further verification.
- The enhanced assertions require final containerized revalidation.
- Additional integration tests should cover GraphQL operations and database interactions.
- End-to-end testing could be introduced using Playwright or Cypress.
- The existing Docker Compose version, Browserslist and Mongoose deprecation warnings remain non-blocking maintenance considerations.

## 13. Lessons Learned

- External framework dependencies must be mocked appropriately when testing isolated React components.
- Snapshot testing helps identify unexpected changes in rendered component structures.
- Explicit DOM assertions improve test readability and clarity.
- Docker provides a reproducible environment for automated test execution.
- Passing component tests should be complemented by static type checking, production builds and integration testing.
- Test failures should be diagnosed before modifying production application logic or accepting new snapshots.

## 14. Conclusion

Chapter 16 successfully established and validated automated component testing for the Food Finder application.

The initial routing-context failure was resolved through dependency mocking, resulting in two passing test suites, six passing tests and two matching snapshots in both local and Docker environments.

The enhanced local tests, TypeScript validation and optimized production build also completed successfully.

This chapter establishes a foundation for future integration testing, end-to-end testing and continuous integration workflows.