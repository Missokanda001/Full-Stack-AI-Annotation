# Docker and Containerization

## Overview

This chapter introduces Docker and containerization through practical exercises using Node.js, Docker Compose, custom networks, and Nginx.

The objective is to understand how applications are packaged, deployed, and executed in isolated environments.

## Learning Objectives

- Understand Docker images and containers.
- Build custom Docker images using Dockerfiles.
- Run and manage containers.
- Configure Docker networking.
- Use Docker Compose to manage multiple services.
- Understand container-to-container communication.
- Configure Nginx as a reverse proxy.
- Deploy a Node.js application using Docker.

## Chapter Structure

### 1. Docker Fundamentals

- Docker installation and environment setup.
- Docker images and containers.
- Container lifecycle and management.
- Docker networks.

### 2. Practical Node.js Containerization

Location: `sample-node-app/`

The application demonstrates:

- Node.js application containerization.
- Dockerfile configuration.
- Docker Compose.
- Nginx reverse proxy.
- Communication between containers.

### 3. Documentation

- [Docker Concepts](docs/docker-concepts.md)
- [Experimental Results](docs/experimental-results.md)

## Technologies Used

| Technology | Purpose |
|---|---|
| Docker | Application containerization |
| Docker Compose | Multi-container management |
| Node.js | Backend application |
| Nginx | Reverse proxy |
| Alpine Linux | Lightweight testing container |
| Linux / WSL | Development environment |

## Practical Result

Successfully deployed a Node.js application inside a Docker container and configured Nginx to forward HTTP requests to the application.


## Key Takeaway

Docker provides a consistent environment for developing, packaging, and running applications. Combining Docker Compose, networking, and Nginx provides a foundation for deploying more complex full-stack applications.