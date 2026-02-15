import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  MapPin, Phone, Mail, Wrench, Droplets, Car, Settings,
  User, ArrowLeft, Clock, Shield, Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Provider } from '@/lib/api';

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string; gradient: string; label: string }> = {
  car_wash: { icon: Car, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', gradient: 'from-blue-500 to-blue-600', label: 'Car Wash' },
  repair: { icon: Wrench, color: 'text-green-600', bg: 'bg-green-50 border-green-200', gradient: 'from-green-500 to-green-600', label: 'Repairs' },
  detailing: { icon: Droplets, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-200', gradient: 'from-purple-500 to-purple-600', label: 'Detailing' },
  maintenance: { icon: Settings, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-200', gradient: 'from-orange-500 to-orange-600', label: 'Maintenance' },
};

interface ProviderProfileProps {
  provider: Provider;
}

export function ProviderProfile({ provider }: ProviderProfileProps) {
  const navigate = useNavigate();
  const config = typeConfig[provider.providerType || ''] || {
    icon: User, color: 'text-gray-600', bg: 'bg-gray-50 border-gray-200', gradient: 'from-gray-500 to-gray-600', label: provider.providerType || 'Provider',
  };
  const TypeIcon = config.icon;

  return (
    <div>
      <Button variant="ghost" onClick={() => navigate('/providers')} className="mb-6 text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Providers
      </Button>

      {/* Hero Banner */}
      <div className={`bg-gradient-to-r ${config.gradient} rounded-2xl p-8 md:p-12 text-white mb-8 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 border-2 border-white rounded-full" />
          <div className="absolute bottom-4 left-4 w-24 h-24 border-2 border-white rounded-full" />
        </div>
        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
            <TypeIcon className="h-10 w-10 md:h-12 md:w-12 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{provider.name}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">{config.label}</Badge>
              <div className="flex items-center gap-1 text-white/80 text-sm">
                <Shield className="h-4 w-4" /> Verified Provider
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">About</h2>
              <p className="text-muted-foreground leading-relaxed">
                Professional {config.label.toLowerCase()} service provider based in {provider.city || 'Sri Lanka'}.
                Committed to delivering high-quality vehicle care services with expertise and reliability.
              </p>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Services Offered</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {getServicesByType(provider.providerType || '').map((service, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center`}>
                      <TypeIcon className={`h-4 w-4 ${config.color}`} />
                    </div>
                    <span className="text-sm font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" /> Business Hours
              </h2>
              <div className="space-y-2">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                  <div key={day} className="flex justify-between items-center py-2 border-b last:border-0">
                    <span className="text-sm font-medium">{day}</span>
                    <span className="text-sm text-muted-foreground">8:00 AM – 6:00 PM</span>
                  </div>
                ))}
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm font-medium">Saturday</span>
                  <span className="text-sm text-muted-foreground">8:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-medium">Sunday</span>
                  <span className="text-sm text-muted-foreground text-red-500">Closed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-2 border-primary/20">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
              <div className="space-y-4">
                {provider.email && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm font-medium">{provider.email}</p>
                    </div>
                  </div>
                )}
                {provider.phone && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="text-sm font-medium">{provider.phone}</p>
                    </div>
                  </div>
                )}
                {(provider.city || provider.district) && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm font-medium">{[provider.city, provider.district].filter(Boolean).join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Ready to book?</h3>
              <p className="text-sm text-muted-foreground mb-4">Book a service with this provider today.</p>
              <Button disabled className="w-full opacity-60">Book Now (Coming Soon)</Button>
              <p className="text-xs text-muted-foreground mt-2">Booking will be available once the booking module is complete.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function getServicesByType(type: string): string[] {
  switch (type) {
    case 'car_wash': return ['Exterior Wash', 'Interior Cleaning', 'Full Detail Wash', 'Engine Wash', 'Wax & Polish', 'Underbody Wash'];
    case 'repair': return ['Engine Repair', 'Brake Service', 'Transmission Repair', 'Electrical Systems', 'AC Repair', 'Suspension Work'];
    case 'detailing': return ['Paint Correction', 'Ceramic Coating', 'Interior Detailing', 'Headlight Restoration', 'Leather Treatment', 'Odor Removal'];
    case 'maintenance': return ['Oil Change', 'Tire Rotation', 'Battery Check', 'Fluid Top-up', 'Filter Replacement', 'General Inspection'];
    default: return ['General Vehicle Service', 'Consultation', 'Custom Requests'];
  }
}
