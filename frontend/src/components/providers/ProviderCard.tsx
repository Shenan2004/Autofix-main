import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Star, User, ShieldCheck, Zap } from 'lucide-react';
import type { Provider } from '@/lib/api';

interface ProviderCardProps {
  provider: Provider;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  // Generate a simple SVG avatar data URL from the provider name
  const avatarDataUrl = (name = '', size = 720) => {
    const initials = (name || 'P')
      .split(' ')
      .map((s) => s.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();

    // deterministic color from name
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      // eslint-disable-next-line no-bitwise
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    const bg = `hsl(${hue} 60% 45%)`;

    const fontSize = Math.floor(size / 3.5);
    const svg = `<?xml version='1.0' encoding='UTF-8'?>\n<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>\n  <rect width='100%' height='100%' fill='${bg}'/>\n  <text x='50%' y='50%' dy='0.1em' text-anchor='middle' dominant-baseline='middle' font-family='Inter, Arial, Helvetica, sans-serif' font-size='${fontSize}' fill='#ffffff' font-weight='700'>${initials}</text>\n</svg>`;

    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  return (
    <Card
      className="group hover:shadow-xl transition-all duration-300 overflow-hidden border hover:border-primary/20 flex flex-col h-auto"
    >
      {/* Image Section */}
      <div className="w-full h-56 relative shrink-0 overflow-hidden bg-muted">
        <img
          src={!imageError && provider.imageUrl ? provider.imageUrl : avatarDataUrl(provider.name)}
          alt={provider.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImageError(true)}
        />
        
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {provider.verified && (
            <Badge className="bg-blue-500/90 hover:bg-blue-500 text-white border-none gap-1.5 px-3 py-1 text-sm">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified
            </Badge>
          )}
          {provider.premium && (
            <Badge className="bg-amber-500/90 hover:bg-amber-500 text-white border-none gap-1.5 px-3 py-1 text-sm">
              <Zap className="h-3.5 w-3.5" /> Premium
            </Badge>
          )}
          {provider.new && (
            <Badge className="bg-green-500/90 hover:bg-green-500 text-white border-none px-3 py-1 text-sm">
              New
            </Badge>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 p-6 flex flex-col gap-4">
        <div>
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="text-sm text-muted-foreground mb-1.5 uppercase tracking-wider font-bold">
                {provider.providerType?.replace('_', ' ') || 'Service Provider'}
              </div>
              <h3 className="font-bold text-2xl group-hover:text-primary transition-colors mb-1">
                {provider.name}
              </h3>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-100 shadow-sm">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-500" />
              <span className="font-bold text-base text-yellow-700">{provider.rating || 'N/A'}</span>
              <span className="text-xs text-yellow-600/60 font-medium">/ 5</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-base text-muted-foreground mb-5">
            <MapPin className="h-5 w-5 text-primary/70 shrink-0" />
            <span className="truncate">
              {[provider.city, provider.district].filter(Boolean).join(' • ')}
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
             <span className="bg-secondary/50 px-3 py-1.5 rounded-lg text-secondary-foreground border border-secondary font-medium">
               {provider.reviewCount?.toLocaleString() || 0}+ Happy Customers
             </span>
             {provider.reviewCount && provider.reviewCount > 50 && (
                <span className="text-emerald-700 font-medium bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 border-dashed flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-emerald-200 text-emerald-600" />
                  Highly Recommended
                </span>
             )}
          </div>
        </div>

        <div className="flex items-end justify-between pt-5 border-t border-dashed mt-auto">
           {provider.startingPrice ? (
              <div className="flex flex-col">
                <span className="text-sm font-medium text-muted-foreground mb-1">Starting from</span>
                <span className="font-bold text-2xl text-primary">Rs. {provider.startingPrice.toLocaleString()}</span>
              </div>
           ) : (
             <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-sm py-1 px-3 font-normal text-muted-foreground">Contact for Price</Badge>
             </div>
           )}

          <Button 
            size="lg"
            className="px-8 font-semibold shadow-md hover:shadow-lg transition-all"
            onClick={() => navigate(`/providers/${provider.id}`)}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
