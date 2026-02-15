-- Create providers table
CREATE TABLE IF NOT EXISTS providers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  provider_type TEXT,
  city TEXT,
  district TEXT,
  rating NUMERIC DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  image_url TEXT,
  verified BOOLEAN DEFAULT false,
  premium BOOLEAN DEFAULT false,
  is_new BOOLEAN DEFAULT false,
  images TEXT[],
  starting_price NUMERIC,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON providers
  FOR SELECT USING (true);

-- Insert sample data
INSERT INTO providers (name, email, phone, provider_type, city, district, rating, review_count, image_url, verified, premium, is_new, starting_price)
VALUES 
  ('AutoFix Premium Garage', 'contact@autofix.com', '+94771234567', 'garage', 'Colombo', 'Colombo 03', 4.8, 124, 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=1000', true, true, false, 5000),
  ('Quick Fix Mechanics', 'info@quickfix.lk', '+94719876543', 'mechanic', 'Kandy', 'Peradeniya', 4.5, 89, 'https://images.unsplash.com/photo-1530124566582-7aa69f63554b?auto=format&fit=crop&q=80&w=1000', true, false, false, 2500),
  ('City Towing Service', 'help@citytowing.lk', '+94775555555', 'recovery', 'Galle', 'Galle Fort', 4.9, 210, 'https://images.unsplash.com/photo-1625902382588-75d315147823?auto=format&fit=crop&q=80&w=1000', true, true, false, 8000),
  ('Hybrid Tech Solutions', 'support@hybridtech.alk', '+94701112233', 'specialist', 'Nugegoda', 'Nugegoda', 4.7, 56, 'https://images.unsplash.com/photo-1487754180477-db33389b7c31?auto=format&fit=crop&q=80&w=1000', false, true, true, 4500),
  ('Lanka Spare Parts', 'sales@lankaparts.lk', '+94112223344', 'spare_parts', 'Kurunegala', 'Kurunegala Town', 4.2, 34, 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=1000', false, false, true, 1000);
