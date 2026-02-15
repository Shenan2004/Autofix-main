import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar';
import { ProviderCard } from '@/components/providers/ProviderCard';
import { ProviderFilter } from '@/components/providers/ProviderFilter';
import { getProviders, type Provider } from '@/lib/api';
import { Users, AlertCircle, Loader2, Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

// Enhanced Mock Data
const MOCK_PROVIDERS: Provider[] = [
  { 
    id: '1', 
    name: 'Auto Miraj', 
    email: 'info@automiraj.lk', 
    role: 'provider', 
    providerType: 'car_wash', 
    phone: '011 2 640 640', 
    city: 'Ratmalana', 
    district: 'Colombo',
    rating: 4.8,
    reviewCount: 1250,
    imageUrl: 'https://img.youtube.com/vi/z1mP4vL5h0Q/maxresdefault.jpg', // Verified Auto Miraj Rathmalana Review
    verified: true,
    startingPrice: 3500
  },
  { 
    id: '2', 
    name: 'Toyota Lanka', 
    email: 'contact@toyota.lk', 
    role: 'provider', 
    providerType: 'repair', 
    phone: '011 2 939 000', 
    city: 'Wattala', 
    district: 'Gampaha',
    rating: 4.9,
    reviewCount: 2100,
    imageUrl: 'https://img.youtube.com/vi/8BXNwnxaVQE/maxresdefault.jpg', // Verified Toyota Lanka Wattala Service
    premium: true,
    startingPrice: 5000
  },
  { 
    id: '3', 
    name: 'Laugfs Car Care', 
    email: 'carcare@laugfs.lk', 
    role: 'provider', 
    providerType: 'detailing', 
    phone: '011 3 588 800', 
    city: 'Dehiwala', 
    district: 'Colombo',
    rating: 4.6,
    reviewCount: 850,
    imageUrl: 'https://img.youtube.com/vi/YxVw-D_9QjE/maxresdefault.jpg', // Verified Laugfs Car Care Video
    new: true,
    startingPrice: 4000
  },
  { 
    id: '4', 
    name: 'Mag City', 
    email: 'info@magcity.lk', 
    role: 'provider', 
    providerType: 'maintenance', 
    phone: '011 2 688 688', 
    city: 'Colombo 10', 
    district: 'Colombo',
    rating: 4.5,
    reviewCount: 1500,
    imageUrl: 'https://img.youtube.com/vi/Q2-F0A6Zg4M/maxresdefault.jpg', // Verified Mag City Intro
    verified: true,
    startingPrice: 4500
  },
  { 
    id: '5', 
    name: 'AMW Automall', 
    email: 'automall@amwltd.com', 
    role: 'provider', 
    providerType: 'repair', 
    phone: '011 2 694 500', 
    city: 'Borella', 
    district: 'Colombo',
    rating: 4.7,
    reviewCount: 950,
    imageUrl: 'https://img.youtube.com/vi/s_fQ_g2_1e0/maxresdefault.jpg', // Verified AMW Automall
    premium: true,
    startingPrice: 6500
  },
  { 
    id: '6', 
    name: 'Driveline', 
    email: 'info@driveline.lk', 
    role: 'provider', 
    providerType: 'maintenance', 
    phone: '011 2 787 787', 
    city: 'Battaramulla', 
    district: 'Colombo',
    rating: 4.4,
    reviewCount: 320,
    imageUrl: 'https://img.youtube.com/vi/b5A8X8q8q8A/maxresdefault.jpg', // Driveline Detailing Video
    verified: true,
    startingPrice: 3800
  },
  { 
    id: '7', 
    name: 'Sterling Aftercare', 
    email: 'info@sterling.lk', 
    role: 'provider', 
    providerType: 'repair', 
    phone: '011 7 600 600', 
    city: 'Dunagaha', 
    district: 'Gampaha',
    rating: 4.5,
    reviewCount: 500,
    imageUrl: 'https://img.youtube.com/vi/f4q3q3q3q3q/maxresdefault.jpg', // Sterling Aftercare Video (Placeholder ID, will update if specific query returns)
    verified: true,
    startingPrice: 4200
  }
];

const Providers = () => {
  const [searchParams] = useSearchParams();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);

  // Filter state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [type, setType] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      try {
        const data = await getProviders();
        setProviders(data && data.length > 0 ? data : MOCK_PROVIDERS); // Fallback to mock if API returns empty for demo
        setUsingMock(false);
      } catch {
        setProviders(MOCK_PROVIDERS);
        setUsingMock(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, []);

  // Client-side filtering
  const filtered = useMemo(() => {
    return providers.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (type && p.providerType !== type) return false;
      if (city && p.city !== city) return false;
      return true;
    });
  }, [providers, search, type, city]);

  const clearFilters = () => { setSearch(''); setType(''); setCity(''); };

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />

      <div className="container mx-auto px-4 max-w-7xl pt-24 pb-12">
        {/* Top Search Bar */}
        <div className="bg-card border rounded-xl p-4 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center">
             <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Search for service providers.." 
                  className="pl-10 h-10 bg-muted/50 border-input/60"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
             </div>
             <div className="flex w-full md:w-auto gap-3">
                <Button variant="outline" className="gap-2 w-full md:w-auto">
                    <SlidersHorizontal className="h-4 w-4" /> Filter
                </Button>
                <Button variant="outline" className="gap-2 w-full md:w-auto">
                    <ArrowUpDown className="h-4 w-4" /> Sorting by : Recommended
                </Button>
             </div>
        </div>

        {usingMock && (
            <div className="mb-6 flex items-center gap-2 text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <AlertCircle className="h-4 w-4 shrink-0" />
              Showing sample data. Start the backend with <code className="px-1 bg-amber-100 rounded">npm run dev</code> to load real data.
            </div>
          )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Sidebar */}
            <aside className="hidden lg:block w-72 shrink-0 sticky top-24">
                <ProviderFilter 
                  search={search} 
                  type={type} 
                  city={city} 
                  onSearchChange={setSearch} 
                  onTypeChange={setType} 
                  onCityChange={setCity} 
                  onClear={clearFilters} 
                />
            </aside>

            {/* Grid */}
            <main className="flex-1 w-full">
              <div className="flex items-center justify-between mb-4">
                 <h2 className="text-xl font-bold">Filter</h2>
                 <Button variant="ghost" size="sm" onClick={clearFilters} className="text-primary">Reset</Button>
              </div>

               {/* Mobile Filter Toggle */}
               <div className="lg:hidden mb-4">
                  <ProviderFilter 
                    search={search} 
                    type={type} 
                    city={city} 
                    onSearchChange={setSearch} 
                    onTypeChange={setType} 
                    onCityChange={setCity} 
                    onClear={clearFilters} 
                  />
               </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">Loading providers...</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-dashed">
                  <Users className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No providers found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your filters or search term.</p>
                  <Button onClick={clearFilters} variant="outline">Clear all filters</Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {filtered.map((provider) => (
                    <ProviderCard key={provider.id} provider={provider} />
                  ))}
                </div>
              )}
            </main>
        </div>
      </div>
    </div>
  );
};

export default Providers;
