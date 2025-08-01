import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FuelItem } from '../types/fuel';

interface FuelStore {
  selectedFuels: FuelItem[];
  customFuels: FuelItem[];
  addSelectedFuel: (fuel: FuelItem) => void;
  removeSelectedFuel: (fuelId: string) => void;
  addCustomFuel: (fuel: Omit<FuelItem, 'id' | 'isCustom'>) => void;
  removeCustomFuel: (fuelId: string) => void;
  clearSelectedFuels: () => void;
}

export const useFuelStore = create<FuelStore>()(
  persist(
    (set, get) => ({
      selectedFuels: [],
      customFuels: [],
      
      addSelectedFuel: (fuel) => {
        const { selectedFuels } = get();
        if (!selectedFuels.find(f => f.id === fuel.id)) {
          set({ selectedFuels: [...selectedFuels, fuel] });
        }
      },
      
      removeSelectedFuel: (fuelId) => {
        const { selectedFuels } = get();
        set({ selectedFuels: selectedFuels.filter(f => f.id !== fuelId) });
      },
      
      addCustomFuel: (fuelData) => {
        const { customFuels } = get();
        const customFuel: FuelItem = {
          ...fuelData,
          id: `custom-${Date.now()}`,
          isCustom: true,
        };
        set({ 
          customFuels: [...customFuels, customFuel],
          selectedFuels: [...get().selectedFuels, customFuel]
        });
      },
      
      removeCustomFuel: (fuelId) => {
        const { customFuels, selectedFuels } = get();
        set({ 
          customFuels: customFuels.filter(f => f.id !== fuelId),
          selectedFuels: selectedFuels.filter(f => f.id !== fuelId)
        });
      },
      
      clearSelectedFuels: () => {
        set({ selectedFuels: [] });
      },
    }),
    {
      name: 'fuel-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ 
        customFuels: state.customFuels,
        selectedFuels: state.selectedFuels 
      }),
    }
  )
);