# Chapter 13: Building the GraphQL API

## 1. Overview

This chapter implements and verifies the GraphQL API
for the Food Finder full-stack application.

The API provides communication between the Next.js
frontend and the MongoDB database through Apollo Server
and Mongoose services.

## 2. Technologies Used

- Next.js
- TypeScript
- GraphQL
- Apollo Server
- Mongoose
- MongoDB
- Docker
- NextAuth.js

## 3. Architecture

Frontend (Next.js)
        |
        v
GraphQL API (/api/graphql)
        |
        v
GraphQL Schema and Resolvers
        |
        v
Mongoose Middleware and Services
        |
        v
MongoDB Database

## 4. Project Structure

```text
foodfinder-application/
├── graphql/
│   ├── locations/
│   │   ├── custom.gql.ts
│   │   ├── queries.gql.ts
│   │   ├── mutations.gql.ts
│   │   ├── queries.ts
│   │   └── mutations.ts
│   ├── schema.ts
│   └── resolvers.ts
├── middleware/
│   ├── auth-guard.ts
│   └── db-connect.ts
├── mongoose/
│   └── locations/
│       ├── model.ts
│       ├── schema.ts
│       └── services.ts
└── pages/
    └── api/
        └── graphql.ts
```

## 5. GraphQL Queries

### Retrieve All Locations

```graphql
query {
  allLocations {
    name
    cuisine
    location_id
  }
}
```

### Retrieve Specific Locations

```graphql
query {
  locationsById(location_ids: ["56018", "62432"]) {
    name
    cuisine
    borough
    location_id
  }
}
```

### Retrieve a User Wishlist

```graphql
query {
  onUserWishlist(user_id: "chapter13-test-user") {
    name
    cuisine
    location_id
  }
}
```

## 6. GraphQL Mutations

The API supports two wishlist mutations:

- addWishlist
- removeWishlist

These mutations update restaurant wishlist membership
through the Mongoose service layer.

The existing authentication guard requires a valid
authenticated session and a matching user ID.

## 7. Apollo Server Integration

Apollo Server is integrated with Next.js through:

pages/api/graphql.ts

The endpoint combines the GraphQL schema, resolvers,
database connection middleware and authentication context.

## 8. Functional Testing

| Test | Result |
| --- | --- |
| Retrieve all locations | Passed |
| Retrieve specific locations | Passed |
| Retrieve user wishlist | Passed |
| Add restaurant to wishlist | Passed |
| Remove restaurant from wishlist | Passed |
| Reject unauthenticated mutation | Passed |
| Frontend wishlist integration | Passed |

Queries were tested using Apollo Sandbox.

Authenticated mutations were tested using the Food
Finder frontend, including adding and removing restaurants
and verifying the resulting wishlist.

## 9. Troubleshooting

### Docker Engine

Docker Desktop must be running before starting
the MongoDB and Mailpit containers.

### MongoDB Connectivity

The local Next.js application connects to MongoDB
through its published port 27017.

Inside Docker, localhost refers to the application
container itself rather than the database container.

The Docker-hosted application connection remains
an outstanding configuration issue.

### Port Conflicts

The local application was successfully tested at:

http://localhost:3002

The GraphQL endpoint was available at:

http://localhost:3002/api/graphql

The assigned development port may change depending
on the availability of other ports.

## 10. Security and Outstanding Improvements

The existing application rejects unauthenticated
wishlist mutations.

The following items remain for future verification
or improvement:

- Test cross-user mutation authorization.
- Enforce private wishlist access if required.
- Improve authentication error status codes.
- Review CORS configuration.
- Resolve Docker-specific database connectivity.

Environment variables and credentials are excluded
from version control.

## 11. Conclusion

The core GraphQL API functionality has been implemented
and successfully tested using the local application.

The existing application code was preserved during
Chapter 13 verification.

Chapter 13 functional testing is complete.

Next: Chapter 14 - Building the Frontend.

