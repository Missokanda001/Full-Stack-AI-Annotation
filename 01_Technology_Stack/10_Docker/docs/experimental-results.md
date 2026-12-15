# Docker Practical Experiments and Results

## 1. Objective

To gain practical experience with Docker images, containers, networking, Node.js containerization, Docker Compose, and Nginx reverse proxy configuration.

## 2. Docker Image Experiments

Pulled and tested the following images:

- alpine
- nginx:alpine

Commands executed:

```bash
docker pull alpine
docker pull nginx:alpine
docker images
```

Result: Both images were successfully downloaded.

## 3. Container Experiments

Created and inspected Docker containers.

Containers used:

- web-server (nginx:alpine)
- sample-node-compose (Node.js application)

Commands:

```bash
docker ps
docker ps -a
```

Result: Both application containers were running successfully.

## 4. Docker Networking Experiment

Created a custom bridge network named:

docker-lab-network

Network configuration:
- Driver: bridge
- Subnet: 172.19.0.0/16
- Gateway: 172.19.0.1

Connected both Nginx and Node.js containers to the network.

Commands:

```bash
docker network create docker-lab-network

docker network connect docker-lab-network sample-node-compose

docker network inspect docker-lab-network
```

Result: Both containers successfully joined the same Docker network.

## 5. Container-to-Container Communication

Used a temporary Alpine container to test communication with Nginx:

```bash
docker run --rm \
  --network docker-lab-network \
  alpine \
  wget -qO- http://web-server
```

Result: Successfully retrieved the default Nginx welcome page.

Tested communication with the Node.js application:

```bash
docker run --rm \
  --network docker-lab-network \
  alpine sh -c \
  "wget -qO- http://web-server && wget -qO- http://sample-node-compose:3000"
```

Result: Both HTTP requests succeeded.

## 6. Nginx Reverse Proxy Experiment

Configured Nginx to forward incoming requests to the Node.js application.

Configuration file:

sample-node-app/nginx/default.conf

## 7. Final Results

The practical experiments successfully demonstrated:

1. Downloading and managing Docker images.
2. Creating and inspecting containers.
3. Creating custom Docker bridge networks.
4. Connecting multiple containers.
5. Testing communication using Alpine.
6. Configuring Nginx as a reverse proxy.
7. Accessing a containerized Node.js application through localhost:8080.

## 8. Conclusion

The experiments confirmed that Docker containers can communicate through custom networks and that Nginx can successfully forward HTTP requests to a Node.js application running in another container.

The Node.js application was successfully accessed through the Nginx reverse proxy.

This completes the practical Docker networking and reverse proxy exercise.