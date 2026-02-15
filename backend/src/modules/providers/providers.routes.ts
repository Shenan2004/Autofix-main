
import { Router } from 'express';
import { ProvidersController } from './providers.controller';

const router = Router();

// GET /providers
router.get('/', ProvidersController.getProviders);

// GET /providers/:id
router.get('/:id', ProvidersController.getProviderById);

export const providersRouter = router;
