import express from 'express';
import type { Router } from 'express';
import { getPetbyId, getPets } from '../controllers/pets.controllers.js';

import { validateNumericId } from '../middleware/pets.middleware.js';
import { pleaseAuth } from '../middleware/pleaseAuth.middleware.js';

export const petRouter: Router = express.Router();

// specific Response Type: res: Response<type>
// petRouter.get('/', (req: Request, res: Response<Pet[]>): void => {
//     res.json(pets);
// });

// String Query Params
petRouter.get('/', getPets);

// specific Request Types: req: Request<{key: type}>
petRouter.get('/:id', pleaseAuth, validateNumericId, getPetbyId);
