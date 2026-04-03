// Service definitions with icons, colors, and metadata
export interface ServiceDefinition {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  gradient: [string, string];
  category: 'emergency' | 'assistance' | 'nearby' | 'utility';
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'mechanic',
    title: 'Call Mechanic',
    subtitle: 'Nearby mechanics',
    icon: 'wrench',
    color: '#FF6B35',
    gradient: ['#FF6B35', '#FF8F66'],
    category: 'assistance',
  },
  {
    id: 'tow-truck',
    title: 'Tow Truck',
    subtitle: 'Request a tow',
    icon: 'tow-truck',
    color: '#1E3A5F',
    gradient: ['#1E3A5F', '#2D5A8B'],
    category: 'assistance',
  },
  {
    id: 'petrol-pump',
    title: 'Petrol Pumps',
    subtitle: 'Find fuel stations',
    icon: 'gas-station',
    color: '#F59E0B',
    gradient: ['#F59E0B', '#FBBF24'],
    category: 'nearby',
  },
  {
    id: 'hotel',
    title: 'Nearby Hotels',
    subtitle: 'Rest & stay',
    icon: 'bed',
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#A78BFA'],
    category: 'nearby',
  },
  {
    id: 'ambulance',
    title: 'Ambulance',
    subtitle: 'Medical emergency',
    icon: 'ambulance',
    color: '#FF3B30',
    gradient: ['#FF3B30', '#FF6B6B'],
    category: 'emergency',
  },
  {
    id: 'battery',
    title: 'Battery Jump',
    subtitle: 'Jump start service',
    icon: 'car-battery',
    color: '#00D4AA',
    gradient: ['#00D4AA', '#34EACA'],
    category: 'assistance',
  },
  {
    id: 'flat-tire',
    title: 'Flat Tire',
    subtitle: 'Tire assistance',
    icon: 'tire',
    color: '#F97316',
    gradient: ['#F97316', '#FB923C'],
    category: 'assistance',
  },
  {
    id: 'fuel-delivery',
    title: 'Fuel Delivery',
    subtitle: 'Get fuel delivered',
    icon: 'fuel',
    color: '#3B82F6',
    gradient: ['#3B82F6', '#60A5FA'],
    category: 'assistance',
  },
  {
    id: 'car-wash',
    title: 'Car Wash',
    subtitle: 'Nearby car washes',
    icon: 'car-wash',
    color: '#06B6D4',
    gradient: ['#06B6D4', '#22D3EE'],
    category: 'nearby',
  },
  {
    id: 'ev-charging',
    title: 'EV Charging',
    subtitle: 'Charging stations',
    icon: 'ev-station',
    color: '#10B981',
    gradient: ['#10B981', '#34D399'],
    category: 'nearby',
  },
  {
    id: 'police',
    title: 'Police',
    subtitle: 'Emergency contact',
    icon: 'shield-account',
    color: '#1E40AF',
    gradient: ['#1E40AF', '#3B82F6'],
    category: 'emergency',
  },
  {
    id: 'share-location',
    title: 'Share Location',
    subtitle: 'Live GPS sharing',
    icon: 'share-variant',
    color: '#7C3AED',
    gradient: ['#7C3AED', '#A78BFA'],
    category: 'utility',
  },
];

export const VEHICLE_TYPES = [
  { id: 'car', label: 'Car', icon: 'car-side', color: '#3B82F6' },
  { id: 'bike', label: 'Bike', icon: 'motorbike', color: '#F97316' },
  { id: 'truck', label: 'Truck', icon: 'truck', color: '#1E3A5F' },
  { id: 'bus', label: 'Bus', icon: 'bus', color: '#8B5CF6' },
  { id: 'ev', label: 'Electric', icon: 'car-electric', color: '#10B981' },
  { id: 'other', label: 'Other', icon: 'car-cog', color: '#6B7280' },
];

export const FUEL_TYPES = ['Petrol', 'Diesel', 'CNG', 'LPG', 'Electric', 'Hybrid'];

// Pakistan-specific mock data
export const MOCK_LOCATIONS = {
  userLocation: { latitude: 33.6844, longitude: 73.0479 }, // Islamabad
  cities: [
    { name: 'Islamabad', lat: 33.6844, lng: 73.0479 },
    { name: 'Lahore', lat: 31.5204, lng: 74.3587 },
    { name: 'Karachi', lat: 24.8607, lng: 67.0011 },
    { name: 'Rawalpindi', lat: 33.5651, lng: 73.0169 },
    { name: 'Peshawar', lat: 34.0151, lng: 71.5249 },
    { name: 'Faisalabad', lat: 31.4187, lng: 73.0791 },
  ],
};
