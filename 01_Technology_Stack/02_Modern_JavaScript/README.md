## Overview

This chapter focuses on modern JavaScript features (ES.Next) and how they can be applied to build clean, maintainable, and efficient server-side applications using Node.js and Express.js.

The practical exercise extends the basic Express.js server developed in Chapter 1 by introducing JavaScript modules, asynchronous programming, promises, `async/await`, and array methods.

## Learning Objectives

By completing this chapter, you understand:

- Use modern JavaScript syntax and ES.Next features.
- Understand JavaScript modules and the `import` and `export` statements.
- Organize application code into separate reusable modules.
- Use arrow functions and template literals.
- Understand asynchronous programming using Promises and `async/await`.
- Make asynchronous HTTP requests using `node-fetch`.
- Process API responses using `Array.map()` and `Array.join()`.
- Handle errors using `try...catch`.
- Integrate modular JavaScript code into an Express.js server.

## Technologies and Tools

| Technology | Purpose |
|---|---|
| JavaScript (ES.Next) | Application programming language |
| Node.js | JavaScript runtime environment |
| Express.js | Web application framework |
| npm | Package and dependency management |
| node-fetch | Making asynchronous HTTP requests |
| VS Code | Code editor |
| Google Chrome | Testing HTTP endpoints and server responses |
| Git and GitHub | Version control and project management |

## Project Structure

```text
02_Modern_JavaScript/
│
├── README.md
│
└── sample-express/
    ├── index.js
    ├── routes.js
    ├── package.json
    ├── package-lock.json
    └── node_modules/
```

Note: `node_modules/` is generated locally when dependencies are installed and should not be committed to GitHub.

## Practical Exercise: Extending Express.js

The exercise involved updating the original Express.js server to use modern JavaScript modules and asynchronous API requests.

### 1. ES Modules

The project uses native JavaScript modules instead of CommonJS `require()` statements.

The following configuration was added to `package.json`:

```json
"type": "module"
```

This allows the application to use:

```javascript
import express from "express";
export { routeHello, routeAPINames };
```

### 2. Creating Reusable Routes

A separate `routes.js` file was created to organize application routes.

Two functions were implemented:

- `routeHello`: Returns a simple Hello World response.
- `routeAPINames`: Makes an asynchronous API request, retrieves user information, and formats the results.

### 3. Asynchronous Programming

The `async` and `await` keywords were introduced to handle operations that take time to complete without blocking the execution flow.

The project uses:

```javascript
const response = await fetch(url);
data = await response.json();
```

The request is handled within a `try...catch` block to manage potential errors.

### 4. Processing API Data

The `Array.map()` method processes the returned user objects and extracts their IDs and names.

Template literals are used to format each result:

```javascript
`id: ${item.id}, name: ${item.name}`
```

The `join()` method combines the results using HTML line breaks:

```javascript
.join("<br>");
```

### 5. Integrating Modules into Express

The `index.js` file imports the route functions and registers them with the Express server.

Two endpoints are available:

| Endpoint | Expected response |
|---|---|
| `/hello` | Hello World! |
| `/api/names` | List of user IDs and names |

The server listens on port `3000`.


## Testing the Application

Open Google Chrome and visit:

**Hello World endpoint**

```text
http://localhost:3000/hello
```

**API names endpoint**

```text
http://localhost:3000/api/names
```

The second endpoint retrieves user information from the external API and displays the IDs and names in the browser.

The application was also tested using Chrome Developer Tools, particularly the Network tab, to understand HTTP requests, response status codes, and browser-server communication.

## Key Concepts Learned

| Concept | What it does |
|---|---|
| ES Modules | Organizes code into reusable modules |
| `import` | Brings functionality from another module |
| `export` | Makes functionality available to other modules |
| Arrow functions | Provides concise function syntax |
| Template literals | Allows dynamic string formatting |
| Promises | Represents the eventual result of asynchronous operations |
| `async/await` | Simplifies asynchronous JavaScript |
| `try...catch` | Handles runtime errors |
| `Array.map()` | Transforms array elements |
| `Array.join()` | Combines array elements into a string |

## Chapter Outcome

Successfully extended the basic Express.js server from Chapter 1 using modern JavaScript features.

The completed application demonstrates modular code organization, asynchronous API communication, data processing, and HTTP endpoint handling.

