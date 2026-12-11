import express from 'express';
import type { Express, Request, Response } from 'express';
import cors from 'cors';

import { petRouter } from './routes/pets.routes.js';

const PORT = 8000;

const app: Express = express();

app.use(cors());

app.use('/pets', petRouter);

app.use((req: Request, res: Response<{ message: string }>): void => {
    res.json({ message: 'Route Not Found' });
});

app.listen(PORT, (): void => {
    console.log(`Listening on POST: ${PORT}`);
});
