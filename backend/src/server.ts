import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import taskRoutes from './routes/task.routes';
import net from 'net';

dotenv.config();

const app = express();
let PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'API + Supabase พร้อมแล้ว 🚀' });
});

app.use('/api/tasks', taskRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'ไม่เจอ path นี้นะ 😅' });
});

// 👇 ฟังก์ชันเช็คพอร์ตว่าว่างไหม
function checkPort(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net
      .createServer()
      .once('error', () => resolve(false))
      .once('listening', () => {
        server.close();
        resolve(true);
      })
      .listen(port, '0.0.0.0');
  });
}

// 👇 ฟังก์ชันเริ่ม server แบบฉลาด
async function startServer() {
  while (!(await checkPort(PORT))) {
    console.log(`⚠️ Port ${PORT} is already in use, trying ${PORT + 1}...`);
    PORT++;
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
