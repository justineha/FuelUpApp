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

export interface FuelRecommendation {
  totalCarbs: number;
  fuelBreakdown: {
    item: FuelItem;
    quantity: number;
    totalCarbs: number;
  }[];
}