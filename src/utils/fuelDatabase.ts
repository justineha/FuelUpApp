import { FuelItem } from '../types/fuel';

export const POPULAR_FUELS: FuelItem[] = [
  // Energy Gels
  { id: 'gu-original', name: 'Original Energy Gel', brand: 'GU', category: 'gel', carbsPerServing: 22, servingSize: '1 packet (32g)', calories: 100 },
  { id: 'gu-roctane', name: 'Roctane Energy Gel', brand: 'GU', category: 'gel', carbsPerServing: 24, servingSize: '1 packet (32g)', calories: 100 },
  { id: 'hammer-gel', name: 'Hammer Gel', brand: 'Hammer Nutrition', category: 'gel', carbsPerServing: 23, servingSize: '1 packet (26g)', calories: 90 },
  { id: 'clif-shot', name: 'Shot Energy Gel', brand: 'Clif', category: 'gel', carbsPerServing: 24, servingSize: '1 packet (34g)', calories: 100 },
  { id: 'maurten-gel', name: 'Gel 100', brand: 'Maurten', category: 'gel', carbsPerServing: 25, servingSize: '1 packet (40g)', calories: 100 },
  { id: 'ssis-go', name: 'GO Isotonic Energy Gel', brand: 'Science in Sport', category: 'gel', carbsPerServing: 22, servingSize: '1 packet (60ml)', calories: 87 },
  
  // Energy Chews
  { id: 'clif-bloks', name: 'Shot Bloks', brand: 'Clif', category: 'chew', carbsPerServing: 24, servingSize: '3 pieces (30g)', calories: 100 },
  { id: 'gu-chomps', name: 'Energy Chews', brand: 'GU', category: 'chew', carbsPerServing: 23, servingSize: '4 pieces (30g)', calories: 90 },
  { id: 'skratch-chews', name: 'Sport Energy Chews', brand: 'Skratch Labs', category: 'chew', carbsPerServing: 20, servingSize: '10 pieces (32g)', calories: 80 },
  { id: 'powerbar-chews', name: 'PowerGel Shots', brand: 'PowerBar', category: 'chew', carbsPerServing: 16, servingSize: '6 pieces (25g)', calories: 70 },
  
  // Sports Drinks
  { id: 'gatorade', name: 'Thirst Quencher', brand: 'Gatorade', category: 'drink', carbsPerServing: 21, servingSize: '12 fl oz (355ml)', calories: 80 },
  { id: 'powerade', name: 'Sports Drink', brand: 'Powerade', category: 'drink', carbsPerServing: 21, servingSize: '12 fl oz (355ml)', calories: 80 },
  { id: 'skratch-hydration', name: 'Sport Hydration Mix', brand: 'Skratch Labs', category: 'drink', carbsPerServing: 19, servingSize: '1 scoop (21g)', calories: 80 },
  { id: 'nuun-sport', name: 'Sport Electrolyte Tablets', brand: 'Nuun', category: 'drink', carbsPerServing: 4, servingSize: '1 tablet (6g)', calories: 15 },
  { id: 'tailwind', name: 'Endurance Fuel', brand: 'Tailwind', category: 'drink', carbsPerServing: 25, servingSize: '1 scoop (27g)', calories: 100 },
  
  // Natural Options
  { id: 'banana', name: 'Banana', category: 'natural', carbsPerServing: 27, servingSize: '1 medium (118g)', calories: 105 },
  { id: 'dates-medjool', name: 'Medjool Dates', category: 'natural', carbsPerServing: 18, servingSize: '1 date (24g)', calories: 66 },
  { id: 'raisins', name: 'Raisins', category: 'natural', carbsPerServing: 22, servingSize: '1 small box (28g)', calories: 85 },
  { id: 'orange', name: 'Orange', category: 'natural', carbsPerServing: 15, servingSize: '1 medium (154g)', calories: 62 },
  { id: 'apple', name: 'Apple', category: 'natural', carbsPerServing: 25, servingSize: '1 medium (182g)', calories: 95 },
  { id: 'dried-figs', name: 'Dried Figs', category: 'natural', carbsPerServing: 24, servingSize: '3 figs (40g)', calories: 95 },
  
  // Popular Snacks
  { id: 'pop-tarts', name: 'Pop-Tarts', brand: 'Kelloggs', category: 'snack', carbsPerServing: 36, servingSize: '1 pastry (50g)', calories: 200 },
  { id: 'haribo-gummy', name: 'Gummy Bears', brand: 'Haribo', category: 'snack', carbsPerServing: 17, servingSize: '17 pieces (30g)', calories: 70 },
  { id: 'sour-patch', name: 'Sour Patch Kids', brand: 'Sour Patch', category: 'snack', carbsPerServing: 26, servingSize: '16 pieces (35g)', calories: 110 },
  { id: 'swedish-fish', name: 'Swedish Fish', brand: 'Swedish Fish', category: 'snack', carbsPerServing: 23, servingSize: '5 pieces (30g)', calories: 100 },
  { id: 'fig-newtons', name: 'Fig Newtons', brand: 'Nabisco', category: 'snack', carbsPerServing: 22, servingSize: '2 cookies (29g)', calories: 110 },
  { id: 'pretzels', name: 'Mini Pretzels', category: 'snack', carbsPerServing: 23, servingSize: '1 oz (28g)', calories: 110 },
  { id: 'graham-crackers', name: 'Graham Crackers', brand: 'Honey Maid', category: 'snack', carbsPerServing: 22, servingSize: '8 crackers (28g)', calories: 130 },
];

export const getCategoryIcon = (category: FuelItem['category']) => {
  switch (category) {
    case 'gel': return 'water';
    case 'chew': return 'square';
    case 'drink': return 'wine';
    case 'natural': return 'leaf';
    case 'snack': return 'fast-food';
    default: return 'nutrition';
  }
};

export const getCategoryColor = (category: FuelItem['category']) => {
  switch (category) {
    case 'gel': return '#3B82F6';
    case 'chew': return '#8B5CF6';
    case 'drink': return '#06B6D4';
    case 'natural': return '#10B981';
    case 'snack': return '#F59E0B';
    default: return '#6B7280';
  }
};