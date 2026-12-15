import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    console.log(
      process.env.MONGODB_URI
        ? 'Connected to MongoDB'
        : 'Using persistent DATA_DIR storage'
    );
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Edemy backend running on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start Edemy server:', err.message);
    process.exit(1);
  }
}

startServer();
