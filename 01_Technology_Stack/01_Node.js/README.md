# Chapter 1: Node.js

## Overview

This chapter introduces Node.js, npm, dependency management,
software security auditing, and backend web development
using Express.js.

## Development Environment

- Node.js: v26.14.0
- npm: 11.21.3
- Express.js: 4.22.3
- Module System: CommonJS

## Learning Objectives

- Understand Node.js and its role in backend development.
- Initialize and manage JavaScript projects using npm.
- Understand semantic versioning.
- Differentiate dependencies and development dependencies.
- Understand direct and transitive dependencies.
- Identify and manage package vulnerabilities.
- Understand HTTP requests and responses.
- Build and execute a basic Express.js web server.

## 1. Node.js and npm

Node.js is a JavaScript runtime that allows JavaScript
to execute outside a web browser.

npm is a package manager used to install, update,
remove, and manage JavaScript dependencies.

## 2. Package Management

### Commands 

| Command | Purpose |
|---|---|
| node -v | Check Node.js version |
| npm -v | Check npm version |
| npx -v | Check npx version |
| npm init | Initialize a project |
| npm install express@4 | Install Express.js |
| npm install --save-dev karma | Install a development dependency |
| npm list --depth=0 | List direct dependencies |
| npm ls glob | Inspect a dependency tree |
| npm audit | Identify known vulnerabilities |
| npm audit --omit=dev | Audit production dependencies |
| npm prune | Remove unnecessary packages |
| npm outdated | Check available package updates |
| npm update | Update compatible dependencies |
| npm uninstall karma | Remove Karma |
| npm install | Install project dependencies |
| npx jsonlint package.json | Validate JSON syntax |

## 3. Project Files

- package.json: Project metadata and dependency requirements.
- package-lock.json: Exact resolved dependency versions.
- node_modules: Installed dependency code.
- index.js: Express.js server implementation.

## 4. Semantic Versioning

Version format: MAJOR.MINOR.PATCH

- MAJOR: Potentially breaking changes.
- MINOR: Backward-compatible functionality.
- PATCH: Backward-compatible bug fixes.

The caret (^) permits compatible updates within the
specified major version for Express 4.

## 5. Dependency Security Audit

Karma was temporarily installed to investigate development
dependencies and transitive security vulnerabilities.

| Metric | Before Cleanup | After Cleanup |
|---|---:|---:|
| Audited packages | 174 | 69 |
| Moderate vulnerabilities | 3 | 0 |

The reported vulnerabilities were associated with Karma,
glob, and rimraf.

Removing Karma eliminated the reported vulnerabilities.
Express.js was retained as the production dependency.

Final audit result: found 0 vulnerabilities.

## 6. Exercise 1: Hello World Express.js Server

A basic HTTP server was implemented using Express.js.

### Installation

    cd sample-express
    npm install

### Start the Server

    node index.js

Expected terminal output:

    Listening on 3000

### Access the Application

Open the following URL in a web browser:

http://localhost:3000/hello

Expected response:

    Hello World!

### Stop the Server

Press Ctrl+C in the terminal.

## 7. Client-Server Architecture

The browser acts as the client, while the Express
application running through Node.js acts as the server.

    Browser (Client)
          |
          | HTTP GET /hello
          v
    Express.js Server
          |
          | HTTP Response
          v
    Hello World!

### Understanding the URL

http://localhost:3000/hello

- http: Communication protocol.
- localhost: The local computer.
- 3000: Server listening port.
- /hello: Application endpoint.

VS Code is the code editor, not the web server.
Node.js executes the JavaScript server code.

## 8. Key Takeaways

- Node.js enables server-side JavaScript execution.
- Express.js simplifies HTTP server development.
- npm manages project dependencies.
- Transitive dependencies can introduce security risks.
- The browser and server communicate through HTTP.
- Local web development does not require internet access
  once the necessary dependencies are installed.
- node_modules should not be committed to GitHub.

## Chapter Status

- [x] Node.js environment configured
- [x] npm package management
- [x] Semantic versioning
- [x] Dependency management
- [x] Security auditing
- [x] JSON validation
- [x] Hello World server implemented
- [x] Browser response verified


