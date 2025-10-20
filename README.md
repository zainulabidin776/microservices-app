### File: `README.md` (Root Level)
````markdown
# Microservices Authentication Application

A complete full-stack microservices application with user authentication, deployed on Kubernetes using Minikube.

## Architecture Overview

- **Frontend**: React + Vite (3 replicas)
- **Backend**: Node.js + Express (3 replicas)
- **Database**: PostgreSQL (1 replica)
- **Orchestration**: Kubernetes (Minikube)
- **Authentication**: JWT-based

## Features

- User Registration (Signup)
- User Login
- JWT Token Authentication
- Forgot Password
- Protected Routes
- Dashboard for authenticated users
- Responsive UI with Tailwind CSS

## Quick Start - Docker Compose (Local Development)

### Prerequisites
- Docker & Docker Compose installed
- Node.js 18+ (if developing locally)

### Steps

1. Clone/Extract the project:
```bash
cd microservices-app
```

2. Build and start services:
```bash
docker-compose up --build
```

3. Wait for services to initialize (2-3 minutes)

4. Access the application:
- Frontend: http://localhost:3000
- Backend Health: http://localhost:8080/health

5. Test the application:
   - Sign up with new credentials
   - Login with created account
   - View dashboard
   - Logout

## Kubernetes Deployment - Minikube

### Prerequisites
- Minikube installed and running
- kubectl installed
- Docker installed

### Deployment Steps

1. **Start Minikube**:
```bash
minikube start --driver=docker
eval $(minikube docker-env)
```

2. **Build Docker Images**:
```bash
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend
```

3. **Create Namespace and Secrets**:
```bash
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/secret.yaml
```

4. **Deploy PostgreSQL**:
```bash
kubectl apply -f kubernetes/postgres-configmap.yaml
kubectl apply -f kubernetes/postgres-deployment.yaml
kubectl apply -f kubernetes/postgres-service.yaml
```

5. **Deploy Backend**:
```bash
kubectl apply -f kubernetes/backend-deployment.yaml
kubectl apply -f kubernetes/backend-service.yaml
```

6. **Deploy Frontend**:
```bash
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
```

7. **Access the Application**:
```bash
# Get Minikube IP
MINIKUBE_IP=$(minikube ip)

# Get Frontend NodePort
FRONTEND_PORT=$(kubectl get service frontend -n microservices -o jsonpath='{.spec.ports[0].nodePort}')

# Access at: http://$MINIKUBE_IP:$FRONTEND_PORT
minikube service frontend -n microservices
```

## Verify Deployment
```bash
# Check all pods are running
kubectl get pods -n microservices

# Check all services
kubectl get svc -n microservices

# Check deployments
kubectl get deployments -n microservices

# View logs
kubectl logs deployment/backend -n microservices
kubectl logs deployment/frontend -n microservices
kubectl logs deployment/postgres -n microservices
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Initiate password reset
- `GET /api/auth/me` - Get current user (requires JWT token)

### Health Check
- `GET /health` - Backend health status

## Default Credentials for Testing

After deployment, use any email/password to signup and test.

Example:
- Email: test@example.com
- Password: Test@123456

## Environment Variables

### Frontend (.env)
````
VITE_API_URL=http://backend:8080
VITE_APP_NAME=Microservices Auth App