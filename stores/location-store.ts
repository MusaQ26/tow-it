import { create } from 'zustand';
import { MOCK_LOCATIONS } from '../constants/services';

interface LocationState {
  latitude: number;
  longitude: number;
  city: string;
  isLocating: boolean;
  hasPermission: boolean;
  setLocation: (lat: number, lng: number, city: string) => void;
  setLocating: (locating: boolean) => void;
  setPermission: (has: boolean) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  latitude: MOCK_LOCATIONS.userLocation.latitude,
  longitude: MOCK_LOCATIONS.userLocation.longitude,
  city: 'Islamabad',
  isLocating: false,
  hasPermission: true, // Mock: always granted

  setLocation: (latitude, longitude, city) => set({ latitude, longitude, city }),
  setLocating: (isLocating) => set({ isLocating }),
  setPermission: (hasPermission) => set({ hasPermission }),
}));
