import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import recipeRoutes from './routes/recipeRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Recipe Management API is running',
  });
});

app.use('/api/recipes', recipeRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

