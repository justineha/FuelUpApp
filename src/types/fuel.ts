export interface FuelItem {
  id: string;
  name: string;
  brand?: string;
  category: 'gel' | 'chew' | 'drink' | 'natural' | 'snack';
  carbsPerServing: number;
  servingSize: string;
  calories: number;
  isCustom?: boolean;
}

export interface FuelPlan {
  type: 'combination' | 'single-source';
  totalCarbs: number;
  items: {
    item: FuelItem;
    quantity: number;
    totalCarbs: number;
  }[];
  description: string;
}

export interface FuelRecommendation {
  targetCarbs: number;
  fuelPlans: FuelPlan[];
  runMinutes: number;
  fuelingStartTime: number;
}