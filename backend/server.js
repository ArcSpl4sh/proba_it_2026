import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes.js';

const app = express();


app.use(express.json());


app.use('/api/users', userRoutes);


mongoose
  .connect('mongodb://localhost:27017/proba_it')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(6969, () => console.log('Serveru e conectat la http://localhost:6969'));
  })
  .catch((err) => console.error('DB n-o mers:', err));