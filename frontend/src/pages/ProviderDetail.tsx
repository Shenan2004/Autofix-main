import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar';
import { ProviderProfile } from '@/components/providers/ProviderProfile';
import { getProviderById, type Provider } from '@/lib/api';
import { Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock provider data fallback
const MOCK_PROVIDERS: Record<string, Provider> = {
  '1': { id: '1', name: 'AutoShine Lanka', email: 'info@autoshinelanka.lk', role: 'provider', providerType: 'car_wash', phone: '+94 77 123 4567', city: 'Colombo', district: 'Western' },
  '2': { id: '2', name: 'MechPro Repairs', email: 'contact@mechpro.lk', role: 'provider', providerType: 'repair', phone: '+94 71 987 6543', city: 'Kandy', district: 'Central' },
  '3': { id: '3', name: 'DetailKing Auto Spa', email: 'hello@detailking.lk', role: 'provider', providerType: 'detailing', phone: '+94 76 555 1234', city: 'Colombo', district: 'Western' },
  '4': { id: '4', name: 'QuickFix Motors', email: 'service@quickfix.lk', role: 'provider', providerType: 'repair', phone: '+94 72 444 5678', city: 'Galle', district: 'Southern' },
  '5': { id: '5', name: 'GreenWash Eco', email: 'eco@greenwash.lk', role: 'provider', providerType: 'car_wash', phone: '+94 75 333 9012', city: 'Negombo', district: 'Western' },
  '6': { id: '6', name: 'Elite Auto Care', email: 'elite@autocare.lk', role: 'provider', providerType: 'maintenance', phone: '+94 70 222 3456', city: 'Colombo', district: 'Western' },
  '7': { id: '7', name: 'ProTune Garage', email: 'info@protune.lk', role: 'provider', providerType: 'repair', phone: '+94 77 111 7890', city: 'Jaffna', district: 'Northern' },
  '8': { id: '8', name: 'CrystalClean Wash', email: 'wash@crystalclean.lk', role: 'provider', providerType: 'car_wash', phone: '+94 76 999 2345', city: 'Matara', district: 'Southern' },
  '9': { id: '9', name: 'Prestige Detail Studio', email: 'studio@prestige.lk', role: 'provider', providerType: 'detailing', phone: '+94 71 888 6789', city: 'Kandy', district: 'Central' },
  '10': { id: '10', name: 'AllFix Maintenance', email: 'support@allfix.lk', role: 'provider', providerType: 'maintenance', phone: '+94 72 777 0123', city: 'Kurunegala', district: 'North Western' },
  '11': { id: '11', name: 'SparkleWash Pro', email: 'pro@sparklewash.lk', role: 'provider', providerType: 'car_wash', phone: '+94 75 666 4567', city: 'Colombo', district: 'Western' },
  '12': { id: '12', name: 'DriveSafe Mechanics', email: 'safe@drivesafe.lk', role: 'provider', providerType: 'repair', phone: '+94 70 555 8901', city: 'Galle', district: 'Southern' },
};

const ProviderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProvider = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const data = await getProviderById(id);
        setProvider(data);
      } catch {
        const mock = MOCK_PROVIDERS[id];
        if (mock) {
          setProvider(mock);
        } else {
          setError('Provider not found');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProvider();
  }, [id]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Loading provider details...</p>
            </div>
          ) : error || !provider ? (
            <div className="text-center py-32">
              <AlertCircle className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{error || 'Provider not found'}</h3>
              <p className="text-muted-foreground mb-6">The provider you're looking for doesn't exist or has been removed.</p>
              <Button onClick={() => navigate('/providers')}>Back to Providers</Button>
            </div>
          ) : (
            <ProviderProfile provider={provider} />
          )}
        </div>
      </section>
    </div>
  );
};

export default ProviderDetail;
