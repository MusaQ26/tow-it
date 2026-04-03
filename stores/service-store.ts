import { create } from 'zustand';

export interface ServiceProvider {
  id: string;
  name: string;
  distance: string;
  rating: number;
  reviews: number;
  eta: string;
  phone: string;
  address: string;
  latitude: number;
  longitude: number;
  isAvailable: boolean;
  price?: string;
}

export interface Booking {
  id: string;
  serviceType: string;
  serviceTitle: string;
  provider: ServiceProvider;
  status: 'requested' | 'assigned' | 'en-route' | 'arrived' | 'completed' | 'cancelled';
  createdAt: string;
  estimatedArrival: string;
  rating?: number;
  review?: string;
  price?: string;
}

interface ServiceState {
  providers: ServiceProvider[];
  activeBooking: Booking | null;
  history: Booking[];
  isLoading: boolean;
  setProviders: (providers: ServiceProvider[]) => void;
  setActiveBooking: (booking: Booking | null) => void;
  updateBookingStatus: (status: Booking['status']) => void;
  addToHistory: (booking: Booking) => void;
  setHistory: (history: Booking[]) => void;
  setLoading: (loading: boolean) => void;
  rateBooking: (bookingId: string, rating: number, review: string) => void;
}

export const useServiceStore = create<ServiceState>((set) => ({
  providers: [],
  activeBooking: null,
  history: [],
  isLoading: false,

  setProviders: (providers) => set({ providers }),
  setActiveBooking: (activeBooking) => set({ activeBooking }),
  updateBookingStatus: (status) =>
    set((state) => ({
      activeBooking: state.activeBooking ? { ...state.activeBooking, status } : null,
    })),
  addToHistory: (booking) =>
    set((state) => ({ history: [booking, ...state.history] })),
  setHistory: (history) => set({ history }),
  setLoading: (isLoading) => set({ isLoading }),
  rateBooking: (bookingId, rating, review) =>
    set((state) => ({
      history: state.history.map((b) =>
        b.id === bookingId ? { ...b, rating, review } : b
      ),
    })),
}));
