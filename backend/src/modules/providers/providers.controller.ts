
import { Request, Response } from 'express';
import { ProvidersService } from './providers.service';

export const ProvidersController = {
  async getProviders(req: Request, res: Response) {
    try {
      const { type, city, search } = req.query;
      
      const filters = {
        type: type as string | undefined,
        city: city as string | undefined,
        search: search as string | undefined
      };

      const providers = await ProvidersService.getProviders(filters);
      return res.json(providers);
    } catch (error) {
      console.error('Error fetching providers:', error);
      return res.status(500).json({ message: 'Failed to fetch providers' });
    }
  },

  async getProviderById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const provider = await ProvidersService.getProviderById(id);
      
      if (!provider) {
        return res.status(404).json({ message: 'Provider not found' });
      }

      return res.json(provider);
    } catch (error) {
      console.error('Error fetching provider details:', error);
      return res.status(500).json({ message: 'Failed to fetch provider details' });
    }
  }
};
