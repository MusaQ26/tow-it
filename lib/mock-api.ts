// Mock API — simulates backend responses with Pakistan-specific data
import { ServiceProvider, Booking } from '../stores/service-store';
import { APP_CONFIG } from '../constants/config';

const delay = () =>
  new Promise((r) =>
    setTimeout(r, APP_CONFIG.mockApiDelay.min + Math.random() * (APP_CONFIG.mockApiDelay.max - APP_CONFIG.mockApiDelay.min))
  );

// Pakistan names and locations
const PROVIDER_NAMES: Record<string, string[]> = {
  mechanic: [
    'Usman Auto Workshop', 'Ali Mechanic & Sons', 'Fast Fix Motors',
    'Bilal Auto Care', 'Khan Motors Workshop', 'Hamza Auto Services',
  ],
  'tow-truck': [
    'Islamabad Tow Service', 'Quick Tow Pakistan', 'SafeRide Towing',
    'RescuePak Tow', 'Capital Recovery Service', 'Rawalpindi Tow Co.',
  ],
  'petrol-pump': [
    'PSO F-8 Markaz', 'Shell Blue Area', 'Total Parco I-8',
    'Attock Petroleum G-9', 'Hascol F-10', 'Byco Srinagar Highway',
  ],
  hotel: [
    'Islamabad Serena Hotel', 'Pearl Continental Rawalpindi',
    'Hotel One F-7', 'Ramada Islamabad', 'Best Western Premier',
    'Envoy Continental Hotel',
  ],
  ambulance: [
    'Rescue 1122 Islamabad', 'Edhi Foundation', 'Chippa Foundation',
    'Pakistan Red Crescent', 'Al-Khidmat Ambulance', 'Aga Khan Ambulance',
  ],
  battery: [
    'PowerStart Battery Service', 'AGS Battery Center', 'Exide Battery House',
    'Phoenix Battery Service', 'Osaka Battery Shop', 'Daewoo Battery',
  ],
  'flat-tire': [
    'PunctureWala Express', 'Quick Tyre Fix', 'Bridgestone Service Center',
    'General Tyre Shop', 'Dunlop Tyre Center', 'Rapid Tyre Assist',
  ],
  'fuel-delivery': [
    'FuelUp Pakistan', 'PetroDelivery.pk', 'FuelDrop Express',
    'TankFull Service', 'Quick Fuel Islamabad', 'OnDemand Fuel',
  ],
  'car-wash': [
    'SparkleWash F-7', 'AquaShine Auto Spa', 'Clean Machine Car Wash',
    'Premier Auto Detailing', 'Crystal Car Care', 'Shine-O-Matic',
  ],
  'ev-charging': [
    'LUMS EV Station', 'Shell Recharge F-8', 'Tesla Supercharger (Coming Soon)',
    'ChargeUp Pakistan', 'Green Energy Station', 'EcoCharge I-10',
  ],
  police: [
    'Islamabad Police HQ', 'Margalla Police Station', 'Shalimar Police',
    'F-8 Police Chowki', 'Kohsar Police Station', 'Industrial Area Police',
  ],
  'share-location': [],
};

const STREETS = [
  'Jinnah Avenue, Blue Area', 'Ataturk Avenue, G-5', 'Faisal Avenue, F-8',
  'Murree Road, Rawalpindi', 'Khayaban-e-Iqbal, F-7', 'Main Margalla Road',
  'Srinagar Highway, I-8', 'Constitution Avenue, G-5', 'Nazimuddin Road, F-7',
  'College Road, F-6', 'Agha Khan Road, F-6/1', 'Aga Shahi Avenue, F-5',
];

function randomBetween(min: number, max: number): number {
  return Math.round((min + Math.random() * (max - min)) * 10) / 10;
}

function generateProviders(serviceType: string, userLat: number, userLng: number): ServiceProvider[] {
  const names = PROVIDER_NAMES[serviceType] || PROVIDER_NAMES.mechanic;
  return names.map((name, index) => {
    const distKm = randomBetween(0.5, 12);
    const etaMin = Math.round(distKm * 3 + Math.random() * 5);
    const latOffset = (Math.random() - 0.5) * 0.04;
    const lngOffset = (Math.random() - 0.5) * 0.04;
    return {
      id: `${serviceType}-${index}`,
      name,
      distance: `${distKm} km`,
      rating: randomBetween(3.5, 5.0),
      reviews: Math.floor(Math.random() * 200) + 10,
      eta: `${etaMin} min`,
      phone: `+92 3${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)} ${Math.floor(1000000 + Math.random() * 9000000)}`,
      address: STREETS[Math.floor(Math.random() * STREETS.length)],
      latitude: userLat + latOffset,
      longitude: userLng + lngOffset,
      isAvailable: Math.random() > 0.2,
      price: `Rs. ${Math.floor(500 + Math.random() * 4500)}`,
    };
  });
}

export const mockApi = {
  // Auth
  async login(email: string, _password: string) {
    await delay();
    return {
      user: { id: '1', fullName: 'Ahmed Khan', email, phone: '+92 300 1234567' },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  async signup(data: { fullName: string; email: string; phone: string; password: string }) {
    await delay();
    return {
      user: { id: '2', fullName: data.fullName, email: data.email, phone: data.phone },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  async forgotPassword(_email: string) {
    await delay();
    return { success: true, message: 'Password reset link sent to your email.' };
  },

  // Services
  async getProviders(serviceType: string, lat: number, lng: number): Promise<ServiceProvider[]> {
    await delay();
    return generateProviders(serviceType, lat, lng);
  },

  async requestService(serviceType: string, providerId: string, providers: ServiceProvider[]): Promise<Booking> {
    await delay();
    const provider = providers.find((p) => p.id === providerId)!;
    return {
      id: 'booking-' + Date.now(),
      serviceType,
      serviceTitle: serviceType.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      provider,
      status: 'requested',
      createdAt: new Date().toISOString(),
      estimatedArrival: provider.eta,
      price: provider.price,
    };
  },

  // Service history
  async getHistory(): Promise<Booking[]> {
    await delay();
    const mockHistory: Booking[] = [
      {
        id: 'h1',
        serviceType: 'tow-truck',
        serviceTitle: 'Tow Truck',
        provider: {
          id: 'p1', name: 'Quick Tow Pakistan', distance: '3.2 km',
          rating: 4.5, reviews: 89, eta: '12 min', phone: '+92 312 4567890',
          address: 'Jinnah Avenue, Blue Area', latitude: 33.7, longitude: 73.05,
          isAvailable: true, price: 'Rs. 2500',
        },
        status: 'completed',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        estimatedArrival: '12 min',
        rating: 5,
        review: 'Excellent service, arrived quickly!',
        price: 'Rs. 2500',
      },
      {
        id: 'h2',
        serviceType: 'mechanic',
        serviceTitle: 'Call Mechanic',
        provider: {
          id: 'p2', name: 'Ali Mechanic & Sons', distance: '1.5 km',
          rating: 4.2, reviews: 156, eta: '8 min', phone: '+92 321 9876543',
          address: 'Khayaban-e-Iqbal, F-7', latitude: 33.72, longitude: 73.06,
          isAvailable: true, price: 'Rs. 1500',
        },
        status: 'completed',
        createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
        estimatedArrival: '8 min',
        rating: 4,
        price: 'Rs. 1500',
      },
      {
        id: 'h3',
        serviceType: 'flat-tire',
        serviceTitle: 'Flat Tire',
        provider: {
          id: 'p3', name: 'PunctureWala Express', distance: '0.8 km',
          rating: 4.8, reviews: 234, eta: '5 min', phone: '+92 333 1112233',
          address: 'Murree Road, Rawalpindi', latitude: 33.59, longitude: 73.02,
          isAvailable: true, price: 'Rs. 800',
        },
        status: 'completed',
        createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
        estimatedArrival: '5 min',
        price: 'Rs. 800',
      },
    ];
    return mockHistory;
  },
};
