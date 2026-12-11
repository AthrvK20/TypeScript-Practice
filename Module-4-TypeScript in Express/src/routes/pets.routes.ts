import express from 'express';
import type { Router } from 'express';
import { getPetbyId, getPets } from '../controllers/pets.controllers.js';

export const petRouter: Router = express.Router();

// specific Response Type: res: Response<type>
// petRouter.get('/', (req: Request, res: Response<Pet[]>): void => {
//     res.json(pets);
// });

// String Query Params
petRouter.get('/', getPets);

// specific Request Types: req: Request<{key: type}>
petRouter.get('/:id', getPetbyId);
