import express from 'express';
import type { Express, Request, Response } from 'express';
import { pets } from './data/pets.js';
import cors from 'cors'

const PORT = 8000;

const app: Express = express();

app.get('/', (req: Request, res: Response): void => {
    res.json(pets);
});

app.use((req: Request, res: Response): void => {
    res.json({message: 'Route Not Found'})
})

app.listen(PORT, (): void => {
    console.log(`Listening on POST: ${PORT}`);
});
