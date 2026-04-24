# The Project Architectural Diagram

![Diagram Description](diagrams/1772032195554.png)

# What is Docker?

Docker is a tool that lets you package an application and everything it needs to run into a small, portable unit called a **container**.

If an application is a meal, Docker puts:

- The recipe (code)  
- The ingredients (libraries, dependencies)  
- The kitchen setup (runtime, system tools)  

…into a sealed lunchbox that works the same everywhere.

---

# Problem Docker Solves

Imagine you build an app on your laptop and it works perfectly.

You send it to your friend.  
It breaks.

**Why**?

Because their computer is different:
- Different OS  
- Different versions  
- Different settings  

Docker solves this by saying:

> “Don’t just send the app. Send the entire environment with it.”

So wherever Docker runs:

- Your laptop  
- Your teammate’s laptop  
- A server  
- The cloud  

It behaves exactly the same.

---

# What Is a Container?

A container is:

- Lightweight  
- Fast to start  
- Isolated from other apps  
- Portable  

It is **NOT** a full virtual machine.

Unlike VMs, containers:

- Share the host OS kernel  
- Use fewer resources  
- Start in seconds  

---

# Why Docker Is Important (Especially for DevOps)

Docker is critical because:

- CI/CD pipelines build Docker images  
- Kubernetes (like EKS) runs Docker containers  
- Microservices are deployed as containers  
- Infrastructure becomes portable  

In modern DevOps, almost everything runs in containers.

---

# Core Docker Concepts

- **Image** → Blueprint of your app  
- **Container** → Running instance of that image  
- **Dockerfile** → Instructions to build the image  
- **Docker Hub** → Public registry of images  

---

# One-Line Definition

Docker is a containerization platform that packages applications and their dependencies so they can run consistently across environments.

---
# How Docker Works Internally

At a high level, Docker uses **Linux kernel features** to create isolated environments called **containers**.

It is **NOT** magic.  
It is **NOT** a virtual machine.  
It is a clever use of Linux primitives.

---

# The Core Architecture

Docker has **3 main components**:

## 1. Docker Client

This is what you use:

```bash
docker build
docker run
docker ps
```

## 2. Docker Daemon (dockerd)

Background service that:

- Builds images  
- Runs containers  
- Manages networks  
- Manages storage  

## 3. Container Runtime

Runs containers using Linux features.

Modern Docker uses:

- `containerd`  
- `runc`  

## What Really Creates a Container?

Docker relies on two key Linux kernel features.

### A. Namespaces (Isolation)

Namespaces isolate resources so each container thinks it owns the system.

**Types:**

- **PID** → Separate process tree  
- **NET** → Separate network stack  
- **MNT** → Separate filesystem  
- **IPC** → Separate interprocess communication  
- **UTS** → Separate hostname  
- **USER** → Separate user IDs  

**Inside a container:**

- It sees its own processes  
- It sees its own network  
- It thinks it's alone  

But it is actually sharing the **host kernel**.

### B. Cgroups (Resource Control)

Control Groups (**cgroups**) limit:

- CPU usage  
- Memory usage  
- Disk I/O  
- Network bandwidth  
---

## What Is a Docker Image?

Docker image is made up of **layers**. Would explain using Dockerfile:

![Diagram Description](diagrams/215011.png)

Each instruction in a Dockerfile creates a layer.  

Each instruction creates a **read-only layer** (except metadata-only instructions like `CMD` and `EXPOSE`, which don’t create heavy filesystem layers).

## Layer 1 — Base Image

```dockerfile
FROM node:14
```
This pulls the official Node.js 14 image. This becomes the foundation layer of the Docker image.

## Layer 2 — Working Directory

```dockerfile
WORKDIR /app
```
Creates /app directory inside the image and sets it as the current working directory. This adds a small metadata/filesystem layer.

## Layer 3 — Copy Dependency Files

```dockerfile
COPY package*.json ./
```

This copies all files ending with .json into /app. A new read-only layer is created.

## Layer 4 — Install Dependencies

```dockerfile
RUN npm install
```

**Docker**:

- Executes the command

- Downloads dependencies

- Creates node_modules/

- Saves the result into a new layer

## Layer 5 — Copy Application Code

```dockerfile
COPY . .
```
This copies:

- app.js

- Other project files

Into **/app**

A new layer is created.

## Layer 6 — Expose Port (Metadata Layer)

```dockerfile
EXPOSE 3000
```
This does NOT open the port. It only documents that the container listens on port 3000.

Light metadata layer.

## Layer 7 — Default Startup Command

```dockerfile
CMD ["node", "app.js"]
```
Defines the default command when the container runs. Also metadata.

## Final Image Stack (From Bottom to Top)

- Layer 6 → App source code (app.js)

- Layer 5 → node_modules (npm install)

- Layer 4 → package.json files

- Layer 3 → /app working directory

- Layer 2 → Node.js runtime

- Layer 1 → Linux OS base

---

# To create a Simple App: Docker Node.js App


To run a Node.js app in Docker, you create a **Dockerfile** that specifies:

- **Base image** (like `node:18`)  
- Your app files  
- Commands to install dependencies  
- The command to start your app  

---

## How the App Works

This application consists of:

- **app.js** – Express server that serves a styled HTML page on port 3000  
- **package.json** – Node.js dependencies (Express framework)  
- **Dockerfile** – Instructions to build the Docker image:  
  - Uses Node.js 14 Alpine image as base  
  - Copies package files and installs dependencies  
  - Copies application code  
  - Exposes port 3000  
  - Runs the app with `npm start`  

---

## Prerequisites

- Docker Desktop installed and running  
- Docker Hub account (for pushing images)  

---

# How to Spin Up the Container

## 1. Build the Docker Image

```bash
docker build -t simple-node-docker-app .
```

![Diagram Description](diagrams/135229.png)
---

## Run the Container

```bash
docker run -d -p 3000:3000 --name node-app simple-node-docker-app
```
![Diagram Description](diagrams/135423.png)

-d runs the container in detached mode (background)

-p 3000:3000 maps port 3000 from container to your local machine

--name node-app gives the container a friendly name

---

## 3. Access the App

Open your browser and visit: http://localhost:3000

![Diagram Description](diagrams/135634.png)

![Diagram Description](diagrams/140455.png)

![Diagram Description](diagrams/140518.png)
---

# How to Push to Docker Hub

## A. Login to Docker Hub

```bash
docker login

Enter your Docker Hub username and password when prompted.
```
---

## B. Tag Your Image

```bash
docker tag simple-node-docker-app YOUR_DOCKERHUB_USERNAME/simple-node-docker-app:latest

Replace YOUR_DOCKERHUB_USERNAME with your actual Docker Hub username.
```
![Diagram Description](diagrams/142708.png)
---

## C. Push to Docker Hub

```bash
docker push YOUR_DOCKERHUB_USERNAME/simple-node-docker-app:latest
```
![Diagram Description](diagrams/142727.png)
---

## D. Pull and Run from Docker Hub (on any machine)

```bash
docker pull YOUR_DOCKERHUB_USERNAME/simple-node-docker-app:latest

docker run -d -p 3000:3000 YOUR_DOCKERHUB_USERNAME/simple-node-docker-app:latest
```
---

## 4. Stop the Container

```bash
docker stop node-app
```
![Diagram Description](diagrams/135752.png)

---

## 5. Remove the Container

```bash
docker rm node-app
```
![Diagram Description](diagrams/135821.png)
---

# Useful Docker Commands

```bash
# List all running containers
docker ps

# List all containers (including stopped)
docker ps -a

# List all images
docker images

# View container logs
docker logs node-app

# Execute commands inside container
docker exec -it node-app sh

# Remove image
docker rmi simple-node-docker-app

# Stop all running containers
docker stop $(docker ps -q)

# Remove all stopped containers
docker rm $(docker ps -a -q)
```
---

## Project Structure

```bash
.
├── app.js           # Express server with HTML/CSS
├── package.json     # Node.js dependencies
├── Dockerfile       # Docker build instructions
└── README.md        # This file
```

## What Happens When You Run `docker run`?

Step-by-step:

1. Docker client sends request to daemon  
2. Daemon checks if image exists locally  
3. If not → pulls from registry  
4. Creates writable container layer  
5. Sets up namespaces  
6. Applies cgroups limits  
7. Configures networking  
8. Starts container process using `runc`  

**Note:** Process becomes **PID 1** inside the container.  
If PID 1 dies → container stops.

---