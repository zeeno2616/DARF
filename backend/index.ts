import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import projectRoutes from './routes/projects';
import proposalRoutes from './routes/proposals';
import userRoutes from './routes/user';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api/user', userRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

