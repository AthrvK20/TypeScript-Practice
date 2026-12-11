import express from 'express';
import type { Express, Request, Response } from 'express';
import { pets } from './data/pets.js';
import type { Pet } from './data/pets.js';
import cors from 'cors';

const PORT = 8000;

const app: Express = express();

// specific Response Type: res: Response<type>
app.get('/', (req: Request, res: Response<Pet[]>): void => {
    res.json(pets);
});

app.get('/:id', (req: Request<{ id: string }>, res: Response): void => {
    const { id } = req.params;
    const pet = pets.find((pet) => pet.id.toString() === id);
    res.json(pet);
});

app.use((req: Request, res: Response<{ message: string }>): void => {
    res.json({ message: 'Route Not Found' });
});

app.listen(PORT, (): void => {
    console.log(`Listening on POST: ${PORT}`);
});
