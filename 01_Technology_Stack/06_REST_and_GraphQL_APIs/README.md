
# REST and GraphQL APIs

## Overview

This chapter explores REST and GraphQL APIs as communication
mechanisms between frontend applications and backend services.

The practical implementation extends the Chapter 5 Next.js
application by integrating Apollo Server and developing a
GraphQL API for retrieving sample weather information.


## Learning Objectives

- Understand REST and GraphQL API architectures.
- Understand HTTP requests and responses.
- Understand over-fetching and under-fetching.
- Define GraphQL schemas and data types.
- Implement GraphQL resolvers.
- Integrate Apollo Server with Next.js.
- Execute queries and mutations.
- Use dynamic GraphQL variables.
- Handle nonexistent records gracefully.
- Test APIs using Apollo Sandbox.
- Manage dependency vulnerabilities.

## Technology Stack

| Technology | Version |
|---|---|
| Next.js | 16.5.1 |
| TypeScript | Project dependency |
| Apollo Server | 5.5.4 |
| GraphQL | 16.15.0 |
| GraphQL Tag | 2.12.7 |
| Apollo Next.js Integration | 4.1.0 |
| GraphQL Tools Utils | 12.0.2 |


## REST vs GraphQL

| Feature | REST | GraphQL |
|---|---|---|
| Architecture | Resource-based | Schema-based |
| Endpoints | Typically multiple | Typically one |
| Data selection | Usually server-defined | Client-defined |
| Read operations | GET | Query |
| Write operations | POST, PUT, PATCH, DELETE | Mutation |
| Data structure | Endpoint-dependent | Strongly typed schema |
| Documentation | Often maintained separately | Schema introspection |

GraphQL allows clients to request specific fields, reducing
unnecessary response data. REST APIs can also implement
field-selection mechanisms.

## System Architecture

```mermaid
flowchart TD
    A[Client - Apollo Sandbox] --> B[Next.js API Endpoint]
    B --> C[Apollo Server]
    C --> D[GraphQL Schema]
    D --> E[Resolvers]
    E --> F[Sample Weather Data]
    F --> G[JSON Response]
    G --> A
```

## Implementation

### 1. GraphQL Schema

File: `graphql/schema.ts`

Defines the available GraphQL data types, queries,
mutation operations, and input structures.

### 2. Sample Data

File: `graphql/data.ts`

Contains an in-memory collection of sample weather records.

Each record includes:

- ZIP code
- Weather condition
- Temperature in Celsius
- Temperature in Fahrenheit
- Related ZIP codes

### 3. Resolvers

File: `graphql/resolvers.ts`

Implements the logic connecting GraphQL operations
to the sample data.

Array filtering is used to retrieve matching records
and return an empty array when no record exists.

### 4. GraphQL API Endpoint

File: `pages/api/graphql.ts`

Integrates Apollo Server with the Next.js Pages Router.


Start the development server:

```powershell
npm.cmd run dev


The demonstration mutation retrieves the existing record
rather than modifying the stored data.

## Experimental Results

| Test | HTTP Status | Response Time | Response Size | Result |
|---|---:|---:|---:|---|
| Complete record | 200 | 17 ms | 115 B | PASS |
| Selected fields | 200 | 12 ms | 57 B | PASS |
| Dynamic variables | 200 | 9 ms | 88 B | PASS |
| Nonexistent record | 200 | 9 ms | 24 B | PASS |
| Mutation | 200 | 16 ms | 85 B | PASS |

Total functional tests passed: 5/5.

### Response Size Analysis

Complete record: 115 bytes.

Selected fields: 57 bytes.

Response size reduction:

(115 - 57) / 115 × 100 = 50.43%

The experiment demonstrates that requesting only the
necessary fields can reduce the response payload.

Response times represent individual local measurements
and should not be interpreted as a formal benchmark.

The original App Router backup was preserved and excluded
from TypeScript compilation because the application
currently uses the Pages Router.

## Current Limitations

- Uses static in-memory sample data.
- Does not connect to a persistent database.
- The demonstration mutation does not update records.
- User authentication is not implemented.
- Testing was performed manually using Apollo Sandbox.
- The dependency override requires future review.