import express from 'express';
import type { Router, Request, Response } from 'express';
import type { Pet } from '../data/pets.js';
import { pets } from '../data/pets.js';

export const petRouter: Router = express.Router();

// specific Response Type: res: Response<type>
// petRouter.get('/', (req: Request, res: Response<Pet[]>): void => {
//     res.json(pets);
// });

// String Query Params
type PetQueryParams = {
    species?: string;
    adopted?: 'true' | 'false';
    minAge?: string;
    maxAge?: string;
};

petRouter.get(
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
petRouter.get(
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
