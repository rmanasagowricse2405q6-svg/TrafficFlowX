import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import authRoutes from './src/routes/auth.js';
import incidentRoutes from './src/routes/incidents.js';
import dashboardRoutes from './src/routes/dashboard.js';
import routeRoutes from './src/routes/routes.js';
import signalRoutes from './src/routes/signals.js';
import emergencyRoutes from './src/routes/emergencies.js';
import hospitalRoutes from './src/routes/hospitals.js';
import violationRoutes from './src/routes/violations.js';
import notificationRoutes from './src/routes/notifications.js';

const app = express();
const server = http.createServer(app);
export const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET','POST','PATCH','DELETE'] }
});
app.set('io', io);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 400, standardHeaders: true, legacyHeaders: false }));

app.get('/api/health', (_req,res) => res.json({ status:'ok', service:'TrafficFlowX API', time:new Date().toISOString() }));
app.use('/api/auth', authRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/signals', signalRoutes);
app.use('/api/emergencies', emergencyRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/violations', violationRoutes);
app.use('/api/notifications', notificationRoutes);

app.use((req,res) => res.status(404).json({ message:`Route not found: ${req.method} ${req.originalUrl}` }));
app.use((err,_req,res,_next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/trafficflowx');
  console.log('MongoDB connected');
  server.listen(PORT, () => console.log(`TrafficFlowX API running on ${PORT}`));
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}
