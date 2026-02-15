import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, RotateCcw } from 'lucide-react';

const PROVIDER_TYPES = [
  { value: 'all', label: 'Any' },
  { value: 'car_wash', label: 'Car Wash' },
  { value: 'repair', label: 'Authorized' }, // Mapping 'repair' to 'Authorized' for demo visual
  { value: 'detailing', label: 'Premium' }, // Mapping for demo
  { value: 'new', label: 'New' },
];

const LOCATIONS = [
  'Colombo', 'Kandy', 'Galle', 'Jaffna', 'Negombo', 'Matara', 'Bambalapitiya'
];

interface ProviderFilterProps {
  search: string;
  type: string;
  city: string;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onCityChange: (value: string) => void;
  onClear: () => void;
}

export function ProviderFilter({
  search, type, city, onSearchChange, onTypeChange, onCityChange, onClear,
}: ProviderFilterProps) {

  return (
    <div className="bg-card w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-xl">Filter</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onClear} 
          className="text-primary hover:text-primary/80 px-0 hover:bg-transparent"
        >
          Reset
        </Button>
      </div>

      {/* Search (Mobile/Sidebar context depending on layout) */}
      <div className="relative mb-8 lg:hidden">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search..." 
          value={search} 
          onChange={(e) => onSearchChange(e.target.value)} 
          className="pl-10" 
        />
      </div>

      {/* Type of Provider */}
      <div className="mb-8">
        <label className="text-sm font-semibold text-foreground mb-3 block">Type of Provider</label>
        <div className="flex flex-wrap gap-2">
          {PROVIDER_TYPES.map((t) => (
            <button
              key={t.value}
              onClick={() => onTypeChange(t.value === 'all' ? '' : t.value)}
              className={`px-4 py-1.5 rounded-md text-sm border transition-all ${
                (type === t.value) || (type === '' && t.value === 'all')
                  ? 'bg-primary/10 border-primary text-primary font-medium'
                  : 'bg-secondary/40 border-transparent text-muted-foreground hover:bg-secondary/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
             <label className="text-sm font-semibold text-foreground">Price Range</label>
             <span className="text-xs text-muted-foreground">{'>'} Intermediate</span>
        </div>
        
        <div className="px-1">
             <Slider defaultValue={[40]} max={100} step={1} className="py-4" />
        </div>
         <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Low</span>
            <span>High</span>
         </div>
      </div>

      {/* Location */}
      <div className="mb-8">
        <label className="text-sm font-semibold text-foreground mb-3 block">Location</label>
        <select
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 appearance-none"
          style={{ backgroundImage: 'none' }} // Custom arrow normally, using std for now
        >
          <option value="">Select Location</option>
          {LOCATIONS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* Ratings */}
      <div className="mb-8">
        <label className="text-sm font-semibold text-foreground mb-3 block">Ratings</label>
        <div className="space-y-3">
          {[5, 4, 3].map((rating) => (
             <div key={rating} className="flex items-center space-x-2">
                <Checkbox id={`rating-${rating}`} />
                <label 
                  htmlFor={`rating-${rating}`}
                  className="text-sm text-foreground/80 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-1"
                >
                   {rating} {rating < 5 ? '& above' : ''} <span className="text-yellow-500">★</span>
                </label>
             </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t">
        <Button className="w-full py-6 font-bold text-md">
           Show (24) Properties
        </Button>
      </div>
    </div>
  );
}
