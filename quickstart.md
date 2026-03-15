# Quickstart Guide: Project Collaboration Platform

Follow these steps to get the platform running on your local machine or a new system.

## Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally
- [Git](https://git-scm.com/)

## 1. Clone the repository (if applicable)
```bash
git clone <repository-url>
cd project-collaboration-platform
```

## 2. Backend Setup
```bash
cd backend
npm install
```

### Configure environment variables
The `.env` file should already be present in the `backend/` folder. Ensure it contains:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/projectcollab
JWT_SECRET=supersecretjwtkey12345
NODE_ENV=development
```

## 3. Frontend Setup
```bash
cd ../frontend
npm install
```

## 4. Running the Application

### Start the Backend
Open a terminal in the `backend/` directory:
```bash
npm run dev
```

### Start the Frontend
Open a separate terminal in the `frontend/` directory:
```bash
npm run dev
```

The application will be accessible at:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000)

## 5. Demo Login
For the initial demo, you can use:
- **Email**: `admin@example.com`
- **Password**: `password`

## Troubleshooting
- **Cannot connect to MongoDB**: Ensure the MongoDB service is running on your system.
- **Port 5000 or 5173 is in use**: You can change the ports in the `.env` or `vite.config.js` files.
