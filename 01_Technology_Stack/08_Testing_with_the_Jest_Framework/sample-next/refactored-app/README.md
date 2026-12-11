
## Overview

This chapter extends the full-stack weather application developed in the previous chapters by introducing comprehensive automated testing using Jest and React Testing Library.

The objective is to verify application correctness, database reliability, API functionality, frontend rendering, error handling, and production-build behaviour.


## Testing Results

| Test Category | Passed |
|---|---:|
| Fundamental unit tests | 5 |
| Database middleware tests | 11 |
| MongoDB connectivity diagnostic | 1 |
| Mongoose service tests | 14 |
| REST API end-to-end tests | 10 |
| GraphQL API end-to-end tests | 9 |
| Hello page UI tests | 3 |
| Homepage UI tests | 6 |
| REST API handler tests | 7 |
| GraphQL resolver tests | 12 |
| GraphQL API handler tests | 5 |
| **Total** | **83** |

All 11 test suites passed, including two UI snapshots.

## Code Coverage

| Metric | Initial Coverage | Final Coverage |
|---|---:|---:|
| Statements | 75% | 100% |
| Branches | 66.66% | 100% |
| Functions | 75% | 100% |
| Lines | 75.70% | 100% |

The final coverage results apply to the source files included in the Jest coverage configuration.

## Key Concepts Implemented

- Unit testing
- Integration testing
- End-to-end API testing
- Mocking external dependencies
- Monitoring function calls using Jest spies
- React component testing
- Snapshot testing
- HTTP status-code validation
- Database connection caching
- Concurrent database initialization
- Database reconnection
- Graceful database cleanup
- Asynchronous error handling
- REST and GraphQL data consistency
- Code coverage analysis
- Production regression testing

## Technical Challenges and Solutions

### MongoDB Compatibility

MongoDB Memory Server was configured to use MongoDB version 8.0.16 for compatibility with the Windows development environment.

### MongoDB Driver Initialization Under Jest

A MongoDB client metadata initialization error was encountered during integration testing.

The issue was resolved by explicitly providing the Node.js operating-system runtime adapter in the Mongoose connection configuration.

### TypeScript Test Scope

Duplicate global variable declarations in the end-to-end test files were resolved by treating the files as independent TypeScript modules.

### Asynchronous Database Cleanup

Additional tests verified that database disconnection waits for pending initialization and continues cleanup when initialization fails.

### Production Server Port Conflict

The production server was successfully launched on port 3001 after port 3000 was found to be occupied.

The end-to-end tests were configured to use the production server through the TEST_BASE_URL environment variable.

## Running the Application

Install dependencies:

```powershell
npm.cmd install
```

Start the development server:

```powershell
npm.cmd run dev
```

## Running Tests

Run unit and integration tests:

```powershell
npm.cmd test
```

Generate the coverage report:

```powershell
npm.cmd run test:coverage
```

Open the HTML coverage report:

```powershell
Start-Process ".\coverage\index.html"
```

Run tests in watch mode:

```powershell
npm.cmd run test:watch
```

## Production Validation

Validate TypeScript:

```powershell
npx.cmd tsc --noEmit
```

Build the application:

```powershell
npm.cmd run build
```

Start the production server:

```powershell
npm.cmd run start -- --port 3001
```

In a separate terminal within the application directory, execute:

```powershell
$env:TEST_BASE_URL = "http://localhost:3001"
npm.cmd run test:e2e
Remove-Item Env:TEST_BASE_URL
```

## Application to the Future AI Annotation Platform

The testing architecture established in this chapter provides a foundation for developing a reliable full-stack AI annotation platform.

Future applications include:

- Annotation submission and validation
- Image and dataset management
- User authentication and authorization
- Database consistency
- Annotation retrieval and modification
- AI inference API validation
- Error recovery
- Frontend regression testing

## Limitations

The application uses a temporary MongoDB database for development and testing.

Although the configured source files achieved 100% measured code coverage, this does not guarantee the absence of defects, security vulnerabilities, or production scalability issues.

## Chapter Status

- 83 automated tests passed
- 11 test suites passed
- 2 snapshots passed
- 100% measured code coverage
- TypeScript validation successful
- Production build successful
- Production API regression testing successful
