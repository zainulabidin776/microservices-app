# Complete MLOps Assignment Execution Guide
## Professional Step-by-Step Instructions

---

## PHASE 1: PREREQUISITES VERIFICATION & INSTALLATION

### Step 1.1: Check if Node.js is Installed

**Command:**
```bash
node --version
npm --version
```

**Expected Output:**
```
v18.0.0 (or higher)
9.0.0 (or higher)
```

**If NOT installed - Install Node.js:**

#### Windows/Mac/Linux:
1. Go to https://nodejs.org/
2. Download LTS version (18.x or higher)
3. Install with default settings
4. Verify: `node --version` and `npm --version`

**OR using Package Manager:**

**Windows (Chocolatey):**
```bash
choco install nodejs
```

**Mac (Homebrew):**
```bash
brew install node
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install nodejs npm
```

---

### Step 1.2: Check if Docker is Installed

**Command:**
```bash
docker --version
docker run hello-world
```

**Expected Output:**
```
Docker version 24.0.0 (or higher)
Hello from Docker! (from hello-world)
```

**If NOT installed - Install Docker:**

#### Windows:
1. Download Docker Desktop from https://www.docker.com/products/docker-desktop
2. Install and restart your computer
3. Verify: `docker --version`

#### Mac:
```bash
brew install docker
# Then open Docker Desktop application
```

#### Linux (Ubuntu/Debian):
```bash
# Remove old versions
sudo apt-get remove docker docker-engine docker.io containerd runc

# Install Docker
sudo apt-get update
sudo apt-get install docker.io

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker

# Verify
docker run hello-world
```

---

### Step 1.3: Check if Minikube is Installed

**Command:**
```bash
minikube version
```

**Expected Output:**
```
minikube version: v1.30.0
```

**If NOT installed - Install Minikube:**

#### Windows:
```bash
# Using Chocolatey
choco install minikube

# OR Download from: https://github.com/kubernetes/minikube/releases
# Download minikube-installer.exe and run it
```

#### Mac:
```bash
brew install minikube
```

#### Linux (Ubuntu/Debian):
```bash
curl -LO https://github.com/kubernetes/minikube/releases/latest/download/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube
```

**Verify Installation:**
```bash
minikube version
```

---

### Step 1.4: Check if kubectl is Installed

**Command:**
```bash
kubectl version --client
```

**Expected Output:**
```
Client Version: v1.27.0
```

**If NOT installed - Install kubectl:**

#### Windows:
```bash
choco install kubernetes-cli
```

#### Mac:
```bash
brew install kubectl
```

#### Linux (Ubuntu/Debian):
```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
```

**Verify Installation:**
```bash
kubectl version --client
```

---

### Step 1.5: COMPLETE PREREQUISITES CHECK SCRIPT

**Run this to check everything at once:**

```bash
# Create a file: check-prerequisites.sh (on Mac/Linux)
# or check-prerequisites.bat (on Windows)

# For Mac/Linux - Save as check-prerequisites.sh:
#!/bin/bash
echo "🔍 Checking Prerequisites..."
echo ""

# Check Node.js
echo "1️⃣ Checking Node.js..."
if command -v node &> /dev/null; then
    echo "✅ Node.js installed: $(node --version)"
else
    echo "❌ Node.js NOT installed"
    exit 1
fi

# Check npm
echo ""
echo "2️⃣ Checking npm..."
if command -v npm &> /dev/null; then
    echo "✅ npm installed: $(npm --version)"
else
    echo "❌ npm NOT installed"
    exit 1
fi

# Check Docker
echo ""
echo "3️⃣ Checking Docker..."
if command -v docker &> /dev/null; then
    echo "✅ Docker installed: $(docker --version)"
else
    echo "❌ Docker NOT installed"
    exit 1
fi

# Check Minikube
echo ""
echo "4️⃣ Checking Minikube..."
if command -v minikube &> /dev/null; then
    echo "✅ Minikube installed: $(minikube version | grep minikube)"
else
    echo "❌ Minikube NOT installed"
    exit 1
fi

# Check kubectl
echo ""
echo "5️⃣ Checking kubectl..."
if command -v kubectl &> /dev/null; then
    echo "✅ kubectl installed: $(kubectl version --client --short)"
else
    echo "❌ kubectl NOT installed"
    exit 1
fi

echo ""
echo "✅ ALL PREREQUISITES INSTALLED!"
```

**Run it:**
```bash
# Mac/Linux
chmod +x check-prerequisites.sh
./check-prerequisites.sh

# Windows (PowerShell)
# Just run each command manually from section 1.1-1.4
```

---

## PHASE 2: PROJECT STRUCTURE VERIFICATION

### Step 2.1: Verify Your Project Structure

**Your project should look like this:**
```
microservices-app/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── authService.js
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── package.json
│   ├── .env
│   ├── .dockerignore
│   ├── vite.config.js
│   └── index.html
│
├── backend/
│   ├── routes/
│   │   └── auth.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── config/
│   │   └── database.js
│   ├── Dockerfile
│   ├── package.json
│   ├── .env
│   ├── .dockerignore
│   └── server.js
│
├── kubernetes/
│   ├── namespace.yaml
│   ├── secret.yaml
│   ├── postgres-configmap.yaml
│   ├── postgres-deployment.yaml
│   ├── postgres-service.yaml
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── frontend-deployment.yaml
│   └── frontend-service.yaml
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

**Command to verify structure:**
```bash
# Mac/Linux
find . -type f -name "*.jsx" -o -name "*.js" -o -name "*.yaml" | head -30

# Windows (PowerShell)
dir -Recurse -Filter "*.jsx", "*.js", "*.yaml" | Select-Object FullName
```

---

## PHASE 3: ENVIRONMENT VARIABLES VERIFICATION

### Step 3.1: Verify Frontend .env

**File: `frontend/.env`**
```
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=Microservices Auth App
```

✅ This is correct - no changes needed for local testing

### Step 3.2: Verify Backend .env

**File: `backend/.env`**
```
PORT=8080
NODE_ENV=production
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/microservices_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d
CORS_ORIGIN=http://localhost:3000
```

✅ This is correct for local testing

---

## PHASE 4: NPM DEPENDENCIES INSTALLATION

### Step 4.1: Install Frontend Dependencies

**Navigate to frontend directory:**
```bash
cd microservices-app
cd frontend
```

**Install dependencies:**
```bash
npm install
```

**Expected Output:**
```
added 500+ packages in 2m
```

**Verify installation:**
```bash
ls -la node_modules/
npm list react
```

---

### Step 4.2: Install Backend Dependencies

**Navigate to backend directory:**
```bash
cd ../backend
# or: cd microservices-app/backend
```

**Install dependencies:**
```bash
npm install
```

**Expected Output:**
```
added 150+ packages in 1m
```

**Verify installation:**
```bash
ls -la node_modules/
npm list express
```

---

## PHASE 5: LOCAL TESTING WITH DOCKER COMPOSE

### Step 5.1: Build Docker Images

**Navigate to project root:**
```bash
cd ../..
# or: cd microservices-app (root directory)
```

**Verify you have docker-compose.yml:**
```bash
ls -la docker-compose.yml
```

**Build images:**
```bash
docker-compose build
```

**Expected Output:**
```
Building postgres
Building backend
Building frontend
Successfully tagged microservices-backend:latest
Successfully tagged microservices-frontend:latest
```

**Verify images are built:**
```bash
docker images | grep -E "postgres|backend|frontend"
```

**Expected Output:**
```
frontend                latest          abc123def456          5 minutes ago      500MB
backend                 latest          def456ghi789          5 minutes ago      450MB
postgres                15-alpine       ghi789jkl012          2 weeks ago        100MB
```

---

### Step 5.2: Start Services with Docker Compose

**Start all services:**
```bash
docker-compose up
```

**Expected Output (Wait 30-60 seconds):**
```
Creating microservices-postgres ... done
Creating microservices-backend ... done
Creating microservices-frontend ... done

postgres_1  | PostgreSQL 15.1 on x86_64-pc-linux-gnu
backend_1   | Backend running on port 8080
frontend_1  | VITE v5.0.0 ready in 512 ms

✅ All services are running!
```

**Do NOT close this terminal. Keep it running.**

---

### Step 5.3: Test Backend Service

**Open NEW terminal/command prompt:**

**Test backend health endpoint:**
```bash
curl http://localhost:8080/health
```

**Expected Output:**
```json
{"status":"Backend is running","timestamp":"2024-01-15T10:30:00.000Z"}
```

✅ Backend is working!

---

### Step 5.4: Test Frontend Service

**Open browser and go to:**
```
http://localhost:3000
```

**Expected:**
- You should see the login page
- Clean white form with email and password fields
- "Sign up" link at bottom

✅ Frontend is working!

---

### Step 5.5: Test Application Signup

**In browser at http://localhost:3000:**

1. Click "Sign up" link
2. Fill in form:
   - First Name: John
   - Last Name: Doe
   - Email: test@example.com
   - Password: Test@123456
   - Confirm: Test@123456
3. Click "Sign Up"
4. Should redirect to login page

**Check backend logs (first terminal):**
```
User created successfully
```

✅ Signup is working!

---

### Step 5.6: Test Application Login

**In browser:**

1. Email: test@example.com
2. Password: Test@123456
3. Click "Login"
4. Should see Dashboard with your name

**Open browser DevTools (F12):**
- Go to Application → LocalStorage
- You should see:
  - `token`: JWT token
  - `user`: User data

✅ Login and JWT is working!

---

### Step 5.7: Test Protected Routes

**In browser DevTools console:**
```javascript
localStorage.clear()
```

**Refresh page or go to http://localhost:3000/dashboard**
- Should redirect to login page

✅ Protected routes working!

---

### Step 5.8: Verify Database

**Open NEW terminal:**

**Connect to PostgreSQL:**
```bash
docker exec -it microservices-postgres psql -U postgres -d microservices_db
```

**In PostgreSQL terminal:**
```sql
SELECT * FROM users;
```

**Expected Output:**
```
 id | first_name | last_name |     email      | password | created_at | updated_at
----+------------+-----------+----------------+----------+------------+------------
  1 | John       | Doe       | test@example.com | [hash] | ...        | ...
```

✅ Database working correctly!

**Exit PostgreSQL:**
```sql
\q
```

---

### Step 5.9: Stop Docker Compose

**In the terminal running docker-compose:**

Press: `Ctrl + C`

**Clean up:**
```bash
docker-compose down -v
```

**Expected Output:**
```
Stopping microservices-backend ... done
Stopping microservices-postgres ... done
Stopping microservices-frontend ... done
Removing microservices-backend ... done
Removing microservices-postgres ... done
Removing microservices-frontend ... done
Removing network microservices-network
Removing volume microservices_postgres_data
```

✅ Docker Compose testing complete!

---

## PHASE 6: MINIKUBE & KUBERNETES SETUP

### Step 6.1: Start Minikube

**Command:**
```bash
minikube start --driver=docker
```

**Expected Output:**
```
😄  minikube v1.30.0 on Darwin
✨  Using the docker driver based on user configuration
📍  Using image gcr.io/minikube/kube-apiserver:v1.27.0
...
🎉  minikube 1.27.0 is up and running
```

**Verify Minikube is running:**
```bash
minikube status
```

**Expected Output:**
```
minikube
type: Control Plane
host: Running
kubelet: Running
apiserver: Running
kubeconfig: Configured
```

✅ Minikube started successfully!

---

### Step 6.2: Configure Docker Environment

**Set Docker environment to use Minikube's Docker:**

**Mac/Linux:**
```bash
eval $(minikube docker-env)
```

**Windows (PowerShell):**
```powershell
minikube docker-env | Invoke-Expression
```

**Verify:**
```bash
docker ps
```

You should see Minikube containers running.

---

### Step 6.3: Build Docker Images in Minikube

**In your project root directory:**

**Build frontend image:**
```bash
docker build -t frontend:latest ./frontend
```

**Expected Output:**
```
Successfully tagged frontend:latest
```

**Build backend image:**
```bash
docker build -t backend:latest ./backend
```

**Expected Output:**
```
Successfully tagged backend:latest
```

**Verify images:**
```bash
docker images | grep -E "frontend|backend"
```

**Expected Output:**
```
frontend         latest    abc123def    2 minutes ago    500MB
backend          latest    def456ghi    2 minutes ago    450MB
```

✅ Images built in Minikube!

---

## PHASE 7: KUBERNETES DEPLOYMENT

### Step 7.1: Create Namespace

**Command:**
```bash
kubectl apply -f kubernetes/namespace.yaml
```

**Expected Output:**
```
namespace/microservices created
```

**Verify:**
```bash
kubectl get namespace microservices
```

**Expected Output:**
```
NAME             STATUS   AGE
microservices    Active   5s
```

✅ Namespace created!

---

### Step 7.2: Create Secrets

**Command:**
```bash
kubectl apply -f kubernetes/secret.yaml
```

**Expected Output:**
```
secret/db-secret created
secret/jwt-secret created
```

**Verify:**
```bash
kubectl get secrets -n microservices
```

**Expected Output:**
```
NAME         TYPE     DATA   AGE
db-secret    Opaque   5      10s
jwt-secret   Opaque   1      10s
```

✅ Secrets created!

---

### Step 7.3: Deploy PostgreSQL

**Apply ConfigMap:**
```bash
kubectl apply -f kubernetes/postgres-configmap.yaml
```

**Expected Output:**
```
configmap/postgres-config created
```

**Deploy PostgreSQL:**
```bash
kubectl apply -f kubernetes/postgres-deployment.yaml
kubectl apply -f kubernetes/postgres-service.yaml
```

**Expected Output:**
```
deployment.apps/postgres created
service/postgres created
```

**Wait for PostgreSQL to be ready:**
```bash
kubectl wait --for=condition=available --timeout=300s deployment/postgres -n microservices
```

**Expected Output:**
```
deployment.apps/postgres condition met
```

**Verify:**
```bash
kubectl get pods -n microservices
```

**Expected Output:**
```
NAME                       READY   STATUS    RESTARTS   AGE
postgres-5d4d8f8d9-abc12   1/1     Running   0          2m
```

✅ PostgreSQL deployed!

---

### Step 7.4: Deploy Backend Service

**Deploy:**
```bash
kubectl apply -f kubernetes/backend-deployment.yaml
kubectl apply -f kubernetes/backend-service.yaml
```

**Expected Output:**
```
deployment.apps/backend created
service/backend created
```

**Wait for backend to be ready:**
```bash
kubectl wait --for=condition=available --timeout=300s deployment/backend -n microservices
```

**Expected Output:**
```
deployment.apps/backend condition met
```

**Verify 3 replicas:**
```bash
kubectl get pods -n microservices
```

**Expected Output:**
```
NAME                       READY   STATUS    RESTARTS   AGE
postgres-5d4d8f8d9-abc12   1/1     Running   0          3m
backend-7c8d9f0a1-def45    1/1     Running   0          1m
backend-7c8d9f0a1-ghi78    1/1     Running   0          1m
backend-7c8d9f0a1-jkl01    1/1     Running   0          1m
```

✅ Backend deployed with 3 replicas!

---

### Step 7.5: Deploy Frontend Service

**Deploy:**
```bash
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
```

**Expected Output:**
```
deployment.apps/frontend created
service/frontend created
```

**Wait for frontend to be ready:**
```bash
kubectl wait --for=condition=available --timeout=300s deployment/frontend -n microservices
```

**Expected Output:**
```
deployment.apps/frontend condition met
```

**Verify 3 replicas:**
```bash
kubectl get pods -n microservices
```

**Expected Output:**
```
NAME                        READY   STATUS    RESTARTS   AGE
postgres-5d4d8f8d9-abc12    1/1     Running   0          5m
backend-7c8d9f0a1-def45     1/1     Running   0          3m
backend-7c8d9f0a1-ghi78     1/1     Running   0          3m
backend-7c8d9f0a1-jkl01     1/1     Running   0          3m
frontend-8d9e0f1a2-mno23    1/1     Running   0          1m
frontend-8d9e0f1a2-pqr56    1/1     Running   0          1m
frontend-8d9e0f1a2-stu89    1/1     Running   0          1m
```

✅ Frontend deployed with 3 replicas!

---

## PHASE 8: VERIFY COMPLETE DEPLOYMENT

### Step 8.1: View All Resources

**Command:**
```bash
kubectl get all -n microservices
```

**Expected Output:**
```
NAME                            READY   STATUS    RESTARTS   AGE
pod/postgres-5d4d8f8d9-abc12    1/1     Running   0          5m
pod/backend-7c8d9f0a1-def45     1/1     Running   0          3m
pod/backend-7c8d9f0a1-ghi78     1/1     Running   0          3m
pod/backend-7c8d9f0a1-jkl01     1/1     Running   0          3m
pod/frontend-8d9e0f1a2-mno23    1/1     Running   0          1m
pod/frontend-8d9e0f1a2-pqr56    1/1     Running   0          1m
pod/frontend-8d9e0f1a2-stu89    1/1     Running   0          1m

NAME                 TYPE        CLUSTER-IP     EXTERNAL-IP   PORT(S)
service/postgres     ClusterIP   10.96.100.10   <none>        5432/TCP
service/backend      ClusterIP   10.96.100.11   <none>        8080/TCP
service/frontend     NodePort    10.96.100.12   <none>        3000:32456/TCP

NAME                       READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/postgres   1/1     1            1           5m
deployment.apps/backend    3/3     3            3           3m
deployment.apps/frontend   3/3     3            3           1m

NAME                                  DESIRED   CURRENT   READY   AGE
replicaset.apps/postgres-5d4d8f8d9    1         1         1       5m
replicaset.apps/backend-7c8d9f0a1     3         3         3       3m
replicaset.apps/frontend-8d9e0f1a2    3         3         3       1m
```

✅ All services deployed successfully!

---

### Step 8.2: Check Pod Details

**View detailed pod information:**
```bash
kubectl describe pods -n microservices
```

**Or for specific pod:**
```bash
kubectl describe pod <pod-name> -n microservices
```

**Expected:** No errors, all pods in Running state

---

### Step 8.3: Check Logs

**Backend logs:**
```bash
kubectl logs deployment/backend -n microservices
```

**Expected Output:**
```
Backend running on port 8080
Database connected successfully
```

**Frontend logs:**
```bash
kubectl logs deployment/frontend -n microservices
```

**Expected Output:**
```
VITE ready in 512 ms
```

**PostgreSQL logs:**
```bash
kubectl logs deployment/postgres -n microservices
```

**Expected Output:**
```
Users table ensured
```

✅ All logs look good!

---

## PHASE 9: ACCESS THE APPLICATION

### Step 9.1: Method 1 - Using Minikube Service (RECOMMENDED)

**Command:**
```bash
minikube service frontend -n microservices
```

**Expected:**
- Browser automatically opens
- Shows application at frontend URL
- Frontend is now accessible!

### Step 9.2: Method 2 - Using NodePort Manually

**Get Minikube IP:**
```bash
minikube ip
```

**Expected Output:**
```
192.168.49.2
```

**Get Frontend NodePort:**
```bash
kubectl get service frontend -n microservices -o jsonpath='{.spec.ports[0].nodePort}'
```

**Expected Output:**
```
32456
```

**Open browser:**
```
http://192.168.49.2:32456
```

✅ Application is accessible!

---

### Step 9.3: Method 3 - Using Port Forwarding

**Forward ports:**
```bash
kubectl port-forward svc/backend 8080:8080 -n microservices &
kubectl port-forward svc/frontend 3000:3000 -n microservices &
```

**Access:**
- Frontend: http://localhost:3000
- Backend: http://localhost:8080/health

---

## PHASE 10: TEST APPLICATION FUNCTIONALITY

### Step 10.1: Test Signup

**In browser (http://minikube-ip:port):**

1. Click "Sign up"
2. Enter:
   - First Name: Alice
   - Last Name: Smith
   - Email: alice@test.com
   - Password: Secure@123456
   - Confirm: Secure@123456
3. Click "Sign Up"
4. Should redirect to login

**Verify in backend logs:**
```bash
kubectl logs deployment/backend -n microservices | grep -i "user created"
```

✅ Signup working!

---

### Step 10.2: Test Login

**In browser login page:**

1. Email: alice@test.com
2. Password: Secure@123456
3. Click "Login"
4. Should see Dashboard with "Welcome, Alice!"

**Check browser DevTools (F12):**
- Application → LocalStorage
- Should have `token` and `user` data

✅ Login working!

---

### Step 10.3: Test Protected Routes

**In browser console (F12):**
```javascript
localStorage.clear()
```

**Refresh or go to dashboard:**
- Should redirect to login

✅ Protected routes working!

---

### Step 10.4: Test Forgot Password

**In browser:**
1. Go to http://minikube-ip:port/forgot-password
2. Enter email: alice@test.com
3. Click "Send Reset Link"
4. Should see success message

**Check backend logs:**
```bash
kubectl logs deployment/backend -n microservices | grep "reset token"
```

✅ Forgot password working!

---

## PHASE 11: VERIFY SCALING & REPLICAS

### Step 11.1: Check Current Replicas

**Command:**
```bash
kubectl get pods -n microservices
```

**Expected:** 3 frontend + 3 backend pods running

---

### Step 11.2: Scale Backend to 5 Replicas

**Command:**
```bash
kubectl scale deployment backend --replicas=5 -n microservices
```

**Expected Output:**
```
deployment.apps/backend scaled
```

**Verify:**
```bash
kubectl get pods -n microservices | grep backend
```

**Expected:** 5 backend pods now running

---

### Step 11.3: Scale Frontend to 5 Replicas

**Command:**
```bash
kubectl scale deployment frontend --replicas=5 -n microservices
```

**Verify:**
```bash
kubectl get pods -n microservices | grep frontend
```

**Expected:** 5 frontend pods now running

---

### Step 11.4: Test Application Still Works

**In browser:**
- Refresh application
- Login again
- Should work smoothly with 5 replicas

✅ Scaling works!

---

### Step 11.5: Scale Back to 3

**Commands:**
```bash
kubectl scale deployment backend --replicas=3 -n microservices
kubectl scale deployment frontend --replicas=3 -n microservices
```

**Verify:**
```bash
kubectl get pods -n microservices
```

**Expected:** 3 replicas each again

---

## PHASE 12: GENERATE EVIDENCE FOR ASSIGNMENT

### Step 12.1: Screenshots to Capture

**1. All pods running:**
```bash
kubectl get pods -n microservices
```
📸 Capture this screenshot showing 9 pods (3+3+1)

**2. All services:**
```bash
kubectl get svc -n microservices
```
📸 Capture showing frontend NodePort service

**3. All resources:**
```bash
kubectl get all -n microservices
```
📸 Capture complete overview

**4. Deployments:**
```bash
kubectl get deployments -n microservices
```
📸 Capture showing 3 replicas each

**5. Application signup:**
📸 Screenshot of signup page working

**6. Application login:**
📸 Screenshot of successful login

**7. Dashboard:**
📸 Screenshot showing user dashboard

**8. Browser network:**
📸 Screenshot showing API calls in DevTools Network tab

**9. Browser storage:**
📸 Screenshot showing JWT token in LocalStorage

**10. Backend logs:**
```bash
kubectl logs deployment/backend -n microservices
```
📸 Capture showing backend running logs

---

### Step 12.2: Create Video Demo (12 minutes)

**Record the following:**

**Part 1: Docker Compose (2 min)**
```bash
docker-compose up --build
# Show all services running
curl http://localhost:8080/health
# Open http://localhost:3000 in browser
```

**Part 2: Signup & Login (2 min)**
- Show signup page
- Complete signup
- Login with credentials
- Show dashboard

**Part 3: Kubernetes Overview (2 min)**
```bash
minikube status
kubectl get all -n microservices
kubectl get pods -n microservices -o wide
```

**Part 4: Pod Details (2 min)**
```bash
kubectl describe pod <backend-pod> -n microservices
kubectl logs deployment/backend -n microservices
```

**Part 5: Scaling Demonstration (2 min)**
```bash
kubectl scale deployment backend --replicas=5 -n microservices
kubectl get pods -n microservices
# Show application still works
kubectl scale deployment backend --replicas=3 -n microservices
```

**Part 6: Access Application in K8s (2 min)**
- Show minikube service frontend -n microservices
- Application running
- Test functionality

---

## PHASE 13: CLEANUP (When Done)

### Step 13.1: Delete Kubernetes Deployment

**Command:**
```bash
kubectl delete namespace microservices
```

**Expected Output:**
```
namespace "microservices" deleted
```

**Verify:**
```bash
kubectl get namespace microservices
```

**Expected:**
```
Error from server (NotFound): namespaces "microservices" not found
```

---

### Step 13.2: Stop Minikube

**Command:**
```bash
minikube stop
```

**Expected Output:**
```
✋  Stopping node "minikube"  ...
🛑  1 nodes stopped.
```

---

### Step 13.3: Delete Minikube (Optional)

**Command:**
```bash
minikube delete
```

**Expected Output:**
```
🔥  Deleting "minikube" in docker ...
```

---

## TROUBLESHOOTING QUICK REFERENCE

### Issue: "docker: command not found"
**Solution:**
```bash
# Restart terminal or:
export PATH="/usr/local/bin:$PATH"
docker --version
```

### Issue: "minikube: command not found"
**Solution:**
- Reinstall minikube from https://minikube.sigs.k8s.io/docs/start/

### Issue: Pods stuck in pending
**Solution:**
```bash
kubectl describe pod <pod-name> -n microservices
# Check if images exist:
docker images | grep -E "frontend|backend"
```

### Issue: Frontend can't connect to backend
**Solution:**
```bash
# Check backend is running:
kubectl logs deployment/backend -n microservices
# Port forward to test:
kubectl port-forward svc/backend 8080:8080 -n microservices &
curl http://localhost:8080/health
```

### Issue: Database connection error
**Solution:**
```bash
# Check PostgreSQL:
kubectl get pods -n microservices | grep postgres
# Check logs:
kubectl logs deployment/postgres -n microservices
# Test connection:
kubectl exec -it <postgres-pod> -n microservices -- psql -U postgres -d microservices_db
```

### Issue: JWT token not valid
**Solution:**
```bash
# Clear browser storage:
# DevTools → Application → LocalStorage → Clear All
# Or in console:
localStorage.clear()
# Signup and login again
```

### Issue: Images not found in Minikube
**Solution:**
```bash
# Ensure Minikube docker-env is set:
eval $(minikube docker-env)
# Rebuild images:
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend
# Verify:
docker images | grep -E "frontend|backend"
```

### Issue: Port already in use (Docker Compose)
**Solution:**
```bash
# Kill existing process:
# Mac/Linux:
lsof -i :3000
kill -9 <PID>
lsof -i :8080
kill -9 <PID>
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: Docker daemon not running
**Solution:**
- Windows/Mac: Open Docker Desktop application
- Linux: `sudo systemctl start docker`

### Issue: kubectl can't connect to cluster
**Solution:**
```bash
# Check if Minikube is running:
minikube status
# If not, start it:
minikube start --driver=docker
```

### Issue: "npm: command not found"
**Solution:**
- Reinstall Node.js from https://nodejs.org/
- Restart terminal
- Verify: `npm --version`

---

## COMPLETE EXECUTION CHECKLIST

### Pre-Deployment ✓
- [ ] Node.js installed (v18+)
- [ ] npm installed
- [ ] Docker installed and running
- [ ] Minikube installed
- [ ] kubectl installed
- [ ] All project files copied correctly
- [ ] Project structure verified
- [ ] .env files correct

### Prerequisites Testing ✓
- [ ] `node --version` works
- [ ] `npm --version` works
- [ ] `docker --version` works
- [ ] `minikube version` works
- [ ] `kubectl version --client` works

### Dependencies Installation ✓
- [ ] Frontend npm install completed
- [ ] Backend npm install completed
- [ ] No npm errors during installation

### Docker Compose Testing ✓
- [ ] `docker-compose build` successful
- [ ] `docker-compose up` successful
- [ ] Backend health check passes
- [ ] Frontend loads at http://localhost:3000
- [ ] Signup functionality works
- [ ] Login functionality works
- [ ] Database has user created
- [ ] `docker-compose down -v` successful

### Minikube Setup ✓
- [ ] `minikube start` successful
- [ ] `minikube status` shows Running
- [ ] `eval $(minikube docker-env)` executed
- [ ] Docker images built in Minikube
- [ ] Images verified with `docker images`

### Kubernetes Deployment ✓
- [ ] Namespace created
- [ ] Secrets created
- [ ] PostgreSQL deployed and running
- [ ] Backend deployed with 3 replicas
- [ ] Frontend deployed with 3 replicas
- [ ] All pods in Running state
- [ ] Services created correctly

### Application Testing ✓
- [ ] Application accessible via minikube service
- [ ] Signup works in Kubernetes
- [ ] Login works in Kubernetes
- [ ] Dashboard shows user info
- [ ] Protected routes work
- [ ] Forgot password works
- [ ] Logout works
- [ ] No errors in logs

### Scaling Testing ✓
- [ ] Scaled backend to 5 replicas
- [ ] Scaled frontend to 5 replicas
- [ ] Application works with 5 replicas
- [ ] Scaled back to 3 replicas
- [ ] All pods healthy after scaling

### Evidence Captured ✓
- [ ] Screenshots of all pods running
- [ ] Screenshots of services
- [ ] Screenshots of deployments
- [ ] Screenshots of signup page
- [ ] Screenshots of login page
- [ ] Screenshots of dashboard
- [ ] Screenshots of localStorage with JWT
- [ ] Screenshots of backend logs
- [ ] Video demo recorded (12 minutes)

### Cleanup ✓
- [ ] Namespace deleted
- [ ] Minikube stopped/deleted
- [ ] Local docker-compose cleaned up
- [ ] No dangling containers/images

---

## FINAL SUMMARY COMMANDS

### One-Command Quick Start (After Prerequisites)

**Docker Compose Full Test:**
```bash
cd microservices-app
docker-compose up --build
# Wait for all services
# In new terminal: curl http://localhost:8080/health
# Open browser: http://localhost:3000
# Test signup, login, dashboard
# Press Ctrl+C to stop
docker-compose down -v
```

**Kubernetes Full Deployment:**
```bash
cd microservices-app

# Start Minikube
minikube start --driver=docker
eval $(minikube docker-env)

# Build images
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend

# Deploy
kubectl apply -f kubernetes/
kubectl wait --for=condition=available --timeout=300s deployment/postgres -n microservices
kubectl wait --for=condition=available --timeout=300s deployment/backend -n microservices
kubectl wait --for=condition=available --timeout=300s deployment/frontend -n microservices

# Access
minikube service frontend -n microservices

# Verify
kubectl get all -n microservices
```

---

## EXPECTED FINAL STATE

### When Everything is Working Perfectly:

**Terminal 1 - Check all pods:**
```bash
$ kubectl get pods -n microservices
NAME                        READY   STATUS    RESTARTS   AGE
backend-xxx1                1/1     Running   0          5m
backend-xxx2                1/1     Running   0          5m
backend-xxx3                1/1     Running   0          5m
frontend-yyy1               1/1     Running   0          3m
frontend-yyy2               1/1     Running   0          3m
frontend-yyy3               1/1     Running   0          3m
postgres-zzz1               1/1     Running   0          7m
```

**Terminal 2 - Check services:**
```bash
$ kubectl get svc -n microservices
NAME       TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)
backend    ClusterIP   10.96.100.11    <none>        8080/TCP
frontend   NodePort    10.96.100.12    <none>        3000:32456/TCP
postgres   ClusterIP   10.96.100.10    <none>        5432/TCP
```

**Terminal 3 - Check logs:**
```bash
$ kubectl logs deployment/backend -n microservices | tail -5
Backend running on port 8080
Database connected successfully
Users table ensured
[INFO] Request to /api/auth/signup
[INFO] User created successfully
```

**Browser - Application Running:**
- Frontend accessible at http://minikube-ip:32456
- Signup/Login working
- Dashboard displaying user info
- All authentication features functional

---

## ASSIGNMENT SUBMISSION REQUIREMENTS

### Deliverables Checklist:

1. **Codebase** ✓
   - [ ] Complete frontend source code
   - [ ] Complete backend source code
   - [ ] All files properly organized
   - [ ] Commit to Git (optional but recommended)

2. **Docker & Kubernetes Configurations** ✓
   - [ ] docker-compose.yml (tested and working)
   - [ ] Frontend Dockerfile
   - [ ] Backend Dockerfile
   - [ ] All 9 Kubernetes YAML files
   - [ ] All tested and deployed successfully

3. **Documentation** ✓
   - [ ] README.md with architecture overview
   - [ ] Step-by-step deployment instructions
   - [ ] Architecture diagram (included in README)
   - [ ] Troubleshooting guide
   - [ ] Access instructions

4. **Evidence of Deployment** ✓
   - [ ] Screenshot: All 9 pods running
   - [ ] Screenshot: Services configured
   - [ ] Screenshot: Deployments with 3 replicas each
   - [ ] Screenshot: Application signup page
   - [ ] Screenshot: Successful login
   - [ ] Screenshot: Dashboard with user info
   - [ ] Screenshot: Backend logs showing requests
   - [ ] Screenshot: Scaling demonstration

5. **Deployment Video Demo** ✓
   - [ ] Duration: 12-15 minutes
   - [ ] Shows Docker Compose setup and testing
   - [ ] Shows Minikube deployment
   - [ ] Shows all 3 pods per service
   - [ ] Shows application functionality
   - [ ] Shows signup/login/dashboard
   - [ ] Shows scaling
   - [ ] Shows logs and monitoring

---

## STEP-BY-STEP FINAL WALKTHROUGH

### Scenario: Assignment Submission Tomorrow

**Today - Do This:**

**11:00 AM - Prerequisites Check**
```bash
node --version          # Should be v18+
npm --version           # Should be v9+
docker --version        # Should be v24+
minikube version        # Should be v1.30+
kubectl version --client # Should be v1.27+
```

**11:15 AM - Verify Project Files**
```bash
cd microservices-app
find . -type f -name "*.jsx" | wc -l  # Should be 7
find . -type f -name "*.js" | wc -l   # Should be 11+
find . -type f -name "*.yaml" | wc -l # Should be 9
```

**11:30 AM - Install Dependencies**
```bash
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

**12:00 PM - Test with Docker Compose**
```bash
docker-compose up --build
# Keep running for 5 minutes
# In another terminal: curl http://localhost:8080/health
# Open browser: http://localhost:3000
# Test signup with: test@assignment.com
# Test login
# Press Ctrl+C
docker-compose down -v
```

**1:00 PM - Deploy to Kubernetes**
```bash
minikube start --driver=docker
eval $(minikube docker-env)
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend
kubectl apply -f kubernetes/
# Wait for all deployments
kubectl wait --for=condition=available --timeout=300s deployment/postgres -n microservices
kubectl wait --for=condition=available --timeout=300s deployment/backend -n microservices
kubectl wait --for=condition=available --timeout=300s deployment/frontend -n microservices
```

**2:00 PM - Verify Deployment**
```bash
kubectl get all -n microservices        # Capture screenshot
kubectl get pods -n microservices -o wide  # Capture screenshot
kubectl get deployments -n microservices   # Capture screenshot
```

**2:15 PM - Test Application in Kubernetes**
```bash
minikube service frontend -n microservices
# Application opens in browser
# Test signup, login, dashboard
# Capture screenshots
```

**2:45 PM - Record Video Demo**
- Record everything: Docker Compose → Kubernetes → Testing
- Total 12-15 minutes
- Keep terminal and browser visible
- Narrate what you're doing

**3:00 PM - Prepare Submission**
- Zip project folder
- Add screenshots folder
- Add video file
- Add README with all instructions
- Submit!

---

## QUICK REFERENCE CARD

Print this and keep it handy:

```
═══════════════════════════════════════════════════════════════
                    MLOPS QUICK COMMANDS
═══════════════════════════════════════════════════════════════

PREREQUISITES:
node --version && npm --version && docker --version && \
minikube version && kubectl version --client

DOCKER COMPOSE:
docker-compose build
docker-compose up
docker-compose down -v

MINIKUBE:
minikube start --driver=docker
eval $(minikube docker-env)
minikube stop
minikube delete

DOCKER BUILD:
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend

KUBERNETES DEPLOY:
kubectl apply -f kubernetes/
kubectl wait --for=condition=available --timeout=300s \
  deployment/postgres -n microservices

KUBERNETES VERIFY:
kubectl get all -n microservices
kubectl get pods -n microservices
kubectl logs deployment/backend -n microservices

SCALE:
kubectl scale deployment backend --replicas=5 -n microservices

ACCESS:
minikube service frontend -n microservices

CLEANUP:
kubectl delete namespace microservices
minikube stop && minikube delete
docker-compose down -v

═══════════════════════════════════════════════════════════════
```

---

## YOU'RE ALL SET! 🚀

### Summary of What You Have:

✅ Complete full-stack microservices application
✅ Frontend: React + Vite + Tailwind CSS
✅ Backend: Node.js + Express + PostgreSQL
✅ Authentication: JWT-based signup, login, forgot password
✅ Containerization: Docker + Docker Compose
✅ Orchestration: Kubernetes on Minikube
✅ Deployment: 3 replicas per service
✅ Documentation: Complete setup & deployment guides
✅ Troubleshooting: Comprehensive solutions
✅ Testing: Full application testing scenarios

### What to Do Now:

1. **Verify all prerequisites are installed** (Section PHASE 1)
2. **Verify project structure** (Section PHASE 2)
3. **Install npm dependencies** (Section PHASE 4)
4. **Test with Docker Compose** (Section PHASE 5)
5. **Deploy to Kubernetes** (Section PHASE 7)
6. **Test all functionality** (Section PHASE 10)
7. **Capture evidence** (Section PHASE 12)
8. **Record video demo** (Section PHASE 12)
9. **Submit assignment!**

### Estimated Total Time:
- Prerequisite check: 10 minutes
- Dependencies installation: 10 minutes
- Docker Compose testing: 15 minutes
- Kubernetes deployment: 15 minutes
- Application testing: 10 minutes
- Capturing evidence: 10 minutes
- Recording video: 15 minutes
- **Total: ~85 minutes (1.5 hours)**

---

## SUPPORT & HELP

If you face any issues:

1. Check the **Troubleshooting** section (in this document)
2. Run prerequisite checks again
3. Review the logs: `kubectl logs deployment/<service> -n microservices`
4. Check all files are in correct locations
5. Verify .env files are correct
6. Ensure Docker and Minikube are running

**You have everything you need. Now execute it! 💪** microservices
# Check service:
kubectl get svc backend -n