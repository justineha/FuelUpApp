import { FuelItem } from '../types/fuel';

export const POPULAR_FUELS: FuelItem[] = [
  // Energy Gels - Popular Brands
  { id: 'gu-original', name: 'Original Energy Gel', brand: 'GU', category: 'gel', carbsPerServing: 22, servingSize: '1 packet (32g)', calories: 100 },
  { id: 'gu-roctane', name: 'Roctane Energy Gel', brand: 'GU', category: 'gel', carbsPerServing: 24, servingSize: '1 packet (32g)', calories: 100 },
  { id: 'gu-liquid', name: 'Liquid Energy Gel', brand: 'GU', category: 'gel', carbsPerServing: 20, servingSize: '1 packet (60g)', calories: 80 },
  
  { id: 'clif-shot', name: 'Shot Energy Gel', brand: 'Clif', category: 'gel', carbsPerServing: 24, servingSize: '1 packet (34g)', calories: 100 },
  { id: 'clif-shot-turbo', name: 'Shot Turbo Energy Gel', brand: 'Clif', category: 'gel', carbsPerServing: 23, servingSize: '1 packet (34g)', calories: 100 },
  
  { id: 'maurten-gel-100', name: 'Gel 100', brand: 'Maurten', category: 'gel', carbsPerServing: 25, servingSize: '1 packet (40g)', calories: 100 },
  { id: 'maurten-gel-160', name: 'Gel 160', brand: 'Maurten', category: 'gel', carbsPerServing: 40, servingSize: '1 packet (65g)', calories: 160 },
  
  { id: 'hammer-gel', name: 'Hammer Gel', brand: 'Hammer Nutrition', category: 'gel', carbsPerServing: 23, servingSize: '1 packet (26g)', calories: 90 },
  { id: 'hammer-gel-flask', name: 'Hammer Gel Flask', brand: 'Hammer Nutrition', category: 'gel', carbsPerServing: 46, servingSize: '1 flask (135ml)', calories: 180 },
  
  { id: 'ssis-go', name: 'GO Isotonic Energy Gel', brand: 'Science in Sport', category: 'gel', carbsPerServing: 22, servingSize: '1 packet (60ml)', calories: 87 },
  { id: 'ssis-beta', name: 'Beta Fuel Gel', brand: 'Science in Sport', category: 'gel', carbsPerServing: 40, servingSize: '1 packet (60ml)', calories: 160 },
  
  { id: 'powerbar-gel', name: 'PowerGel', brand: 'PowerBar', category: 'gel', carbsPerServing: 27, servingSize: '1 packet (41g)', calories: 110 },
  { id: 'powerbar-gel-hydro', name: 'PowerGel Hydro', brand: 'PowerBar', category: 'gel', carbsPerServing: 23, servingSize: '1 packet (67ml)', calories: 90 },
  
  { id: 'honey-stinger-gel', name: 'Energy Gel', brand: 'Honey Stinger', category: 'gel', carbsPerServing: 24, servingSize: '1 packet (32g)', calories: 100 },
  { id: 'honey-stinger-plus', name: 'Energy Gel Plus', brand: 'Honey Stinger', category: 'gel', carbsPerServing: 24, servingSize: '1 packet (32g)', calories: 100 },
  
  { id: 'spring-energy', name: 'Long Haul Energy Gel', brand: 'Spring Energy', category: 'gel', carbsPerServing: 22, servingSize: '1 packet (32g)', calories: 90 },
  { id: 'huma-gel', name: 'Chia Energy Gel', brand: 'Huma', category: 'gel', carbsPerServing: 23, servingSize: '1 packet (42g)', calories: 90 },
  { id: 'untapped-gel', name: 'Mapleaid Gel', brand: 'UnTapped', category: 'gel', carbsPerServing: 19, servingSize: '1 packet (35g)', calories: 80 },
  
  // Energy Chews & Blocks
  { id: 'clif-bloks', name: 'Shot Bloks', brand: 'Clif', category: 'chew', carbsPerServing: 24, servingSize: '3 pieces (30g)', calories: 100 },
  { id: 'clif-bloks-margarita', name: 'Shot Bloks Margarita', brand: 'Clif', category: 'chew', carbsPerServing: 24, servingSize: '3 pieces (30g)', calories: 100 },
  
  { id: 'gu-chomps', name: 'Energy Chews', brand: 'GU', category: 'chew', carbsPerServing: 23, servingSize: '4 pieces (30g)', calories: 90 },
  
  { id: 'skratch-chews', name: 'Sport Energy Chews', brand: 'Skratch Labs', category: 'chew', carbsPerServing: 20, servingSize: '10 pieces (32g)', calories: 80 },
  { id: 'skratch-fruit-drops', name: 'Fruit Drops', brand: 'Skratch Labs', category: 'chew', carbsPerServing: 15, servingSize: '8 pieces (24g)', calories: 70 },
  
  { id: 'powerbar-chews', name: 'PowerGel Shots', brand: 'PowerBar', category: 'chew', carbsPerServing: 16, servingSize: '6 pieces (25g)', calories: 70 },
  { id: 'honey-stinger-chews', name: 'Organic Energy Chews', brand: 'Honey Stinger', category: 'chew', carbsPerServing: 23, servingSize: '1 packet (32g)', calories: 100 },
  { id: 'probar-bolt', name: 'Bolt Energy Chews', brand: 'ProBar', category: 'chew', carbsPerServing: 21, servingSize: '3 pieces (24g)', calories: 90 },
  
  // Sports Drinks & Mixes
  { id: 'gatorade', name: 'Thirst Quencher', brand: 'Gatorade', category: 'drink', carbsPerServing: 21, servingSize: '12 fl oz (355ml)', calories: 80 },
  { id: 'gatorade-endurance', name: 'Endurance Formula', brand: 'Gatorade', category: 'drink', carbsPerServing: 14, servingSize: '12 fl oz (355ml)', calories: 50 },
  { id: 'powerade', name: 'Sports Drink', brand: 'Powerade', category: 'drink', carbsPerServing: 21, servingSize: '12 fl oz (355ml)', calories: 80 },
  
  { id: 'skratch-hydration', name: 'Sport Hydration Mix', brand: 'Skratch Labs', category: 'drink', carbsPerServing: 19, servingSize: '1 scoop (21g)', calories: 80 },
  { id: 'skratch-superfuel', name: 'Super High-Carb Mix', brand: 'Skratch Labs', category: 'drink', carbsPerServing: 70, servingSize: '1 scoop (84g)', calories: 280 },
  
  { id: 'tailwind', name: 'Endurance Fuel', brand: 'Tailwind', category: 'drink', carbsPerServing: 25, servingSize: '1 scoop (27g)', calories: 100 },
  { id: 'tailwind-recovery', name: 'Recovery Mix', brand: 'Tailwind', category: 'drink', carbsPerServing: 36, servingSize: '2 scoops (45g)', calories: 200 },
  
  { id: 'nuun-sport', name: 'Sport Electrolyte Tablets', brand: 'Nuun', category: 'drink', carbsPerServing: 4, servingSize: '1 tablet (6g)', calories: 15 },
  { id: 'nuun-endurance', name: 'Endurance', brand: 'Nuun', category: 'drink', carbsPerServing: 23, servingSize: '1 scoop (32g)', calories: 100 },
  
  { id: 'maurten-drink-mix-160', name: 'Drink Mix 160', brand: 'Maurten', category: 'drink', carbsPerServing: 40, servingSize: '1 sachet (40g)', calories: 160 },
  { id: 'maurten-drink-mix-320', name: 'Drink Mix 320', brand: 'Maurten', category: 'drink', carbsPerServing: 79, servingSize: '1 sachet (83g)', calories: 320 },
  
  { id: 'liquid-iv', name: 'Hydration Multiplier', brand: 'Liquid IV', category: 'drink', carbsPerServing: 11, servingSize: '1 packet (16g)', calories: 45 },
  { id: 'scratch-labs-clear', name: 'Clear Hydration Mix', brand: 'Skratch Labs', category: 'drink', carbsPerServing: 16, servingSize: '1 packet (19g)', calories: 60 },
  
  // Natural Fuel Options
  { id: 'banana', name: 'Banana', category: 'natural', carbsPerServing: 27, servingSize: '1 medium (118g)', calories: 105 },
  { id: 'dates-medjool', name: 'Medjool Dates', category: 'natural', carbsPerServing: 18, servingSize: '1 date (24g)', calories: 66 },
  { id: 'dates-deglet', name: 'Deglet Noor Dates', category: 'natural', carbsPerServing: 16, servingSize: '1 date (20g)', calories: 60 },
  { id: 'raisins', name: 'Raisins', category: 'natural', carbsPerServing: 22, servingSize: '1 small box (28g)', calories: 85 },
  { id: 'orange', name: 'Orange', category: 'natural', carbsPerServing: 15, servingSize: '1 medium (154g)', calories: 62 },
  { id: 'apple', name: 'Apple', category: 'natural', carbsPerServing: 25, servingSize: '1 medium (182g)', calories: 95 },
  { id: 'dried-figs', name: 'Dried Figs', category: 'natural', carbsPerServing: 24, servingSize: '3 figs (40g)', calories: 95 },
  { id: 'dried-apricots', name: 'Dried Apricots', category: 'natural', carbsPerServing: 17, servingSize: '8 halves (30g)', calories: 67 },
  { id: 'grapes', name: 'Grapes', category: 'natural', carbsPerServing: 16, servingSize: '1 cup (92g)', calories: 62 },
  { id: 'watermelon', name: 'Watermelon', category: 'natural', carbsPerServing: 12, servingSize: '1 cup cubed (154g)', calories: 46 },
  { id: 'coconut-water', name: 'Coconut Water', category: 'natural', carbsPerServing: 9, servingSize: '1 cup (240ml)', calories: 46 },
  { id: 'maple-syrup', name: 'Pure Maple Syrup', category: 'natural', carbsPerServing: 17, servingSize: '1 tbsp (20g)', calories: 52 },
  { id: 'honey', name: 'Honey', category: 'natural', carbsPerServing: 17, servingSize: '1 tbsp (21g)', calories: 64 },
  
  // Popular Running Snacks & Treats
  { id: 'pop-tarts', name: 'Pop-Tarts', brand: 'Kelloggs', category: 'snack', carbsPerServing: 36, servingSize: '1 pastry (50g)', calories: 200 },
  { id: 'pop-tarts-mini', name: 'Pop-Tarts Bites', brand: 'Kelloggs', category: 'snack', carbsPerServing: 18, servingSize: '1 pouch (25g)', calories: 100 },
  
  { id: 'haribo-gummy', name: 'Gummy Bears', brand: 'Haribo', category: 'snack', carbsPerServing: 17, servingSize: '17 pieces (30g)', calories: 70 },
  { id: 'sour-patch', name: 'Sour Patch Kids', brand: 'Sour Patch', category: 'snack', carbsPerServing: 26, servingSize: '16 pieces (35g)', calories: 110 },
  { id: 'swedish-fish', name: 'Swedish Fish', brand: 'Swedish Fish', category: 'snack', carbsPerServing: 23, servingSize: '5 pieces (30g)', calories: 100 },
  { id: 'skittles', name: 'Skittles', brand: 'Skittles', category: 'snack', carbsPerServing: 47, servingSize: '1 pack (56g)', calories: 230 },
  { id: 'starburst', name: 'Starburst', brand: 'Starburst', category: 'snack', carbsPerServing: 34, servingSize: '8 pieces (40g)', calories: 160 },
  { id: 'jelly-beans', name: 'Jelly Beans', category: 'snack', carbsPerServing: 26, servingSize: '20 pieces (28g)', calories: 100 },
  
  { id: 'fig-newtons', name: 'Fig Newtons', brand: 'Nabisco', category: 'snack', carbsPerServing: 22, servingSize: '2 cookies (29g)', calories: 110 },
  { id: 'animal-crackers', name: 'Animal Crackers', brand: 'Nabisco', category: 'snack', carbsPerServing: 22, servingSize: '16 crackers (30g)', calories: 130 },
  { id: 'pretzels', name: 'Mini Pretzels', category: 'snack', carbsPerServing: 23, servingSize: '1 oz (28g)', calories: 110 },
  { id: 'goldfish', name: 'Goldfish Crackers', brand: 'Pepperidge Farm', category: 'snack', carbsPerServing: 20, servingSize: '55 pieces (30g)', calories: 150 },
  { id: 'graham-crackers', name: 'Graham Crackers', brand: 'Honey Maid', category: 'snack', carbsPerServing: 22, servingSize: '8 crackers (28g)', calories: 130 },
  
  // International & Specialty Items
  { id: 'rice-balls', name: 'Rice Balls (Onigiri)', category: 'snack', carbsPerServing: 35, servingSize: '1 ball (100g)', calories: 150 },
  { id: 'energy-balls', name: 'Date Energy Balls', category: 'natural', carbsPerServing: 12, servingSize: '1 ball (20g)', calories: 60 },
  { id: 'pb-sandwich', name: 'PB&J Sandwich Quarter', category: 'snack', carbsPerServing: 18, servingSize: '1/4 sandwich (30g)', calories: 100 },
  { id: 'boiled-potatoes', name: 'Small Boiled Potatoes', category: 'natural', carbsPerServing: 26, servingSize: '3 small (150g)', calories: 110 },
  { id: 'sweet-potato', name: 'Roasted Sweet Potato', category: 'natural', carbsPerServing: 24, servingSize: '1/2 medium (75g)', calories: 90 },
  
  // Homemade Options
  { id: 'rice-cakes', name: 'Plain Rice Cakes', category: 'snack', carbsPerServing: 7, servingSize: '1 cake (9g)', calories: 35 },
  { id: 'oatmeal-cookie', name: 'Homemade Oatmeal Cookie', category: 'snack', carbsPerServing: 18, servingSize: '1 cookie (25g)', calories: 120 },
  { id: 'energy-bites', name: 'Oat Energy Bites', category: 'natural', carbsPerServing: 8, servingSize: '1 bite (15g)', calories: 50 },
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