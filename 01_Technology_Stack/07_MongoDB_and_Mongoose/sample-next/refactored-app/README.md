# MongoDB and Mongoose

## Overview

This chapter extends the REST and GraphQL application developed in Chapter 6 by integrating MongoDB as the database layer and Mongoose as the Object Data Modeling (ODM) library.

The application demonstrates database initialization, document modeling, database seeding, connection reuse, asynchronous database operations, and shared data access through REST and GraphQL.

## Technology Stack

| Technology | Version |
|---|---|
| Next.js | 16.5.1 |
| MongoDB | 8.0.16 |
| Mongoose | 9.13.3 |
| MongoDB Memory Server | 12.0.0 |
| TypeScript | Project-configured version |
| Apollo Server | GraphQL server |
| Operating System | Windows 10 Pro, x64 |



## Key Concepts Implemented

- NoSQL databases and document-based storage.
- Mongoose interfaces, schemas and models.
- Asynchronous database operations.
- Database connection caching and reuse.
- Idempotent database seeding.
- REST API input validation and error handling.
- GraphQL queries and mutations.
- Shared database access through multiple API interfaces.



## REST API

Endpoint:

```text
http://localhost:3000/api/v1/weather/96815
```

Example response:

```json
{
"zip": "96815",
"weather": "sunny",
"tempC": "25C",
"tempF": "70F",
"friends": ["96814", "96826"]
}
```

MongoDB and Mongoose also provide document metadata such as `_id` and `__v`.

## GraphQL API

Endpoint:

```text
http://localhost:3000/api/graphql
```

Example query:

```graphql
query GetWeather {
weather(zip: "96815") {
zip
weather
tempC
tempF
}
}
```

Example mutation:

```graphql
mutation UpdateWeather {
weather(
data: {
zip: "96815"
weather: "rainy"
tempC: "20C"
tempF: "68F"
friends: ["96814", "96826"]
}
) {
zip
weather
tempC
tempF
}
}
```

## Cross-API Consistency Experiment

A weather document was updated through GraphQL and subsequently retrieved through the REST API.

| Field | Before | After |
|---|---|---|
| ZIP code | 96815 | 96815 |
| Weather | sunny | rainy |
| Temperature | 25C | 20C |
| MongoDB document ID | Unchanged | Unchanged |

The experiment demonstrated that both APIs access the same underlying database and that the existing document was updated successfully.

## Troubleshooting and Compatibility

MongoDB version 8.3.16 failed to start on Windows 10 Pro with exit code:

```text
3221225785 (0xC0000139)
```

The Microsoft Visual C++ Redistributable was confirmed to be installed. Debugging isolated the failure to the native MongoDB executable rather than the application code.

MongoDB version 8.0.16 was tested independently and started successfully.

The working version was explicitly configured in `middleware/db-connect.ts`:

```typescript
MongoMemoryServer.create({
binary: {
version: "8.0.16",
},
});
```

The precise underlying Windows library incompatibility was not established.

## Technical Verification

| Test | Result |
|---|---|
| MongoDB startup | Passed |
| Database seeding | Passed |
| REST API retrieval | Passed |
| GraphQL mutation | Passed |
| Cross-API consistency | Passed |
| TypeScript compilation | Passed |
| Production build | Passed |
| npm security audit | 0 reported vulnerabilities |

## Limitations

MongoDB Memory Server is used for local development and educational purposes. Database contents may be lost when the temporary database instance stops.

The application does not yet implement production authentication, authorization, persistent database deployment, or comprehensive automated testing.

The npm audit result covers reported npm dependency vulnerabilities at the time of testing and is not a complete application security assessment.
