
import { supabase } from '../../config/supabase';

export const ProvidersService = {
  async getProviders(filters: { type?: string; city?: string; search?: string }) {
    let query = supabase
      .from('providers')
      .select('*');

    if (filters.type) {
      // Assuming 'type' from frontend maps to 'provider_type' in DB
      // Frontend uses underscore e.g. 'spare_parts', DB might use same or spaces.
      // Let's assume exact match for now based on init_providers.sql
      query = query.eq('provider_type', filters.type);
    }

    if (filters.city) {
      query = query.eq('city', filters.city);
    }

    if (filters.search) {
      // Simple case-insensitive search on name
      query = query.ilike('name', `%${filters.search}%`);
    }
    
    // Order by rating descending by default
    query = query.order('rating', { ascending: false });

    const { data, error } = await query;
    
    if (error) throw error;
    
    // Transform data to match frontend Provider interface if necessary
    // properties like is_new -> new, provider_type -> providerType, etc.
    return data.map(provider => ({
      ...provider,
      providerType: provider.provider_type,
      imageUrl: provider.image_url,
      reviewCount: provider.review_count,
      startingPrice: provider.starting_price,
      // camelCase conversion
      isNew: provider.is_new, // keeping both for safety, or we map explicitly
      new: provider.is_new,
    }));
  },

  async getProviderById(id: string) {
    const { data, error } = await supabase
      .from('providers')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    if (!data) return null;

    return {
      ...data,
      providerType: data.provider_type,
      imageUrl: data.image_url,
      reviewCount: data.review_count,
      startingPrice: data.starting_price,
      new: data.is_new,
    };
  }
};
