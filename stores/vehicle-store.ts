import { create } from 'zustand';

export interface Vehicle {
  id: string;
  type: string;
  typeIcon: string;
  typeColor: string;
  model: string;
  numberPlate: string;
  fuelType: string;
}

interface VehicleState {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  removeVehicle: (id: string) => void;
  selectVehicle: (vehicle: Vehicle) => void;
  setVehicles: (vehicles: Vehicle[]) => void;
}

export const useVehicleStore = create<VehicleState>((set) => ({
  vehicles: [],
  selectedVehicle: null,

  addVehicle: (vehicleData) => {
    const vehicle: Vehicle = {
      ...vehicleData,
      id: Date.now().toString(),
    };
    set((state) => ({
      vehicles: [...state.vehicles, vehicle],
      selectedVehicle: state.selectedVehicle || vehicle,
    }));
  },

  removeVehicle: (id) =>
    set((state) => ({
      vehicles: state.vehicles.filter((v) => v.id !== id),
      selectedVehicle: state.selectedVehicle?.id === id ? state.vehicles[0] || null : state.selectedVehicle,
    })),

  selectVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
  setVehicles: (vehicles) => set({ vehicles, selectedVehicle: vehicles[0] || null }),
}));
