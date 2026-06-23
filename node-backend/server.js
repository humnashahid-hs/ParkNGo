import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// import admin from 'firebase-admin'; // Uncomment when setting up Firebase Admin with service account

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'ParkNGo Backend is running smoothly.' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
