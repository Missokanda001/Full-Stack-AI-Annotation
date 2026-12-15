# Docker Fundamentals and Core Concepts

## 1. Introduction to Docker

Docker is a platform for developing, packaging, and running applications inside isolated environments called containers.

Containers package applications together with their dependencies, libraries, and configuration.

## 2. Docker Images and Containers

### Docker Images
An image is a read-only template used to create containers.

Images used in this chapter:
- alpine
- nginx:alpine
- hello-world
- sample-node-app

Useful commands:

```bash
docker images
docker pull alpine
docker image ls
```

### Docker Containers

Containers are running instances of Docker images.

Useful commands:

```bash
docker ps
docker ps -a
docker run hello-world
docker stop web-server
docker rm web-server
```

## 3. Docker Networks

Docker networks allow containers to communicate with each other.

Create a network:

```bash
docker network create docker-lab-network
```

Inspect the network:

```bash
docker network inspect docker-lab-network
```

Connect an existing container:

```bash
docker network connect docker-lab-network sample-node-compose
```

Test communication:

```bash
docker run --rm --network docker-lab-network alpine \
  wget -qO- http://web-server
```

## 4. Dockerizing a Node.js Application

A Dockerfile defines how an application image is built.

The sample application uses:
- Node.js
- npm
- Express
- Docker

Build the image:

```bash
docker build -t sample-node-app .
```

Run the container:

```bash
docker run -p 3000:3000 sample-node-app
```

## 5. Docker Compose

Docker Compose manages multiple containers through a YAML configuration file.

The project uses compose.yaml to define the Node.js application.

Start services:

```bash
docker compose up -d --build
```

View running services:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs
```

Stop services:

```bash
docker compose down
```

## 6. Nginx Reverse Proxy

Nginx acts as a reverse proxy between the browser and the Node.js application.

The configuration is located at:

sample-node-app/nginx/default.conf

Nginx forwards incoming HTTP requests to:

http://sample-node-compose:3000

This allows users to access the application through port 8080.

## 7. Container Communication

The Docker lab demonstrates communication between:

1. Nginx container
2. Node.js application container
3. Alpine testing container

The containers communicate using Docker network DNS names.


## Key Lessons

- Docker images package application environments.
- Containers execute applications in isolated environments.
- Docker networks enable container-to-container communication.
- Docker Compose simplifies multi-container management.
- Nginx can serve as a reverse proxy.
- Docker makes applications easier to package and deploy.

## 10. Conclusion

This chapter successfully demonstrated containerization of a Node.js application, communication between containers, Docker networking, Docker Compose, and Nginx reverse proxy configuration.