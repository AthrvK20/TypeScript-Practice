import express from 'express';
import type { Express, Request, Response } from 'express';
import { pets } from './data/pets.js';
import type { Pet } from './data/pets.js';
import cors from 'cors';

const PORT = 8000;

const app: Express = express();

// specific Response Type: res: Response<type>
// app.get('/', (req: Request, res: Response<Pet[]>): void => {
//     res.json(pets);
// });

// String Query Params
type PetQueryParams = {
    species?: string;
    adopted?: 'true' | 'false';
    minAge?: string;
    maxAge?: string;
};

app.get(
    '/',
    (
        req: Request<{}, unknown, {}, PetQueryParams>,
        res: Response<Pet[]>,
    ): void => {
        const { species, adopted, minAge, maxAge } = req.query;

        let filteredPets: Pet[] = pets;

        if (species) {
            filteredPets = filteredPets.filter((pet: Pet): boolean => {
                return pet.species.toLowerCase() === species.toLowerCase();
            });
        }
        if (adopted) {
            filteredPets = filteredPets.filter((pet: Pet): boolean => {
                return pet.adopted === JSON.parse(adopted);
            });
        }
        if (minAge) {
            filteredPets = filteredPets.filter((pet: Pet): boolean => {
                return pet.age >= JSON.parse(minAge);
            });
        }
        if (maxAge) {
            filteredPets = filteredPets.filter((pet: Pet): boolean => {
                return pet.age <= JSON.parse(maxAge);
            });
        }

        res.json(filteredPets);
    },
);

// specific Request Types: req: Request<{key: type}>
app.get(
    '/:id',
    (
        req: Request<{ id: string }>,
        res: Response<Pet | { message: string }>,
    ): void => {
        const { id } = req.params;
        const pet: Pet | undefined = pets.find(
            (pet: Pet): boolean => pet.id.toString() === id,
        );
        if (!pet) res.status(404).json({ message: 'No Pet Found' });
        res.json(pet);
    },
);

app.use((req: Request, res: Response<{ message: string }>): void => {
    res.json({ message: 'Route Not Found' });
});

app.listen(PORT, (): void => {
    console.log(`Listening on POST: ${PORT}`);
});
