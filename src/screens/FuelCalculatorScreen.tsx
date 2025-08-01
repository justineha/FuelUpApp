import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, Modal, Alert, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { cn } from '../utils/cn';
import { FuelItem, FuelRecommendation } from '../types/fuel';
import { POPULAR_FUELS, getCategoryIcon, getCategoryColor } from '../utils/fuelDatabase';
import { useFuelStore } from '../state/fuelStore';

const getFuelEmoji = (fuel: FuelItem): string => {
  try {
    const brandLower = fuel.brand?.toLowerCase() || '';
    const nameLower = fuel.name?.toLowerCase() || '';
    
    // Brand-specific emojis
    if (brandLower.includes('gu')) return '🧪';
    if (brandLower.includes('clif')) return '🍫';
    if (brandLower.includes('gatorade')) return '🥤';
    if (brandLower.includes('maurten')) return '💧';
    if (brandLower.includes('honey stinger')) return '🍯';
    if (brandLower.includes('skratch')) return '🥤';
    if (brandLower.includes('tailwind')) return '💨';
    if (brandLower.includes('powerbar')) return '⚡';
    if (brandLower.includes('nuun')) return '💊';
    if (brandLower.includes('science in sport') || brandLower.includes('sis')) return '🔬';
    if (brandLower.includes('hammer')) return '🔨';
    if (brandLower.includes('spring energy')) return '🌱';
    if (brandLower.includes('huma')) return '🌾';
    if (brandLower.includes('untapped')) return '🍁';
    
    // Name-specific emojis
    if (nameLower.includes('banana')) return '🍌';
    if (nameLower.includes('date')) return '🟤';
    if (nameLower.includes('pop-tart')) return '🧇';
    if (nameLower.includes('gummy')) return '🐻';
    if (nameLower.includes('sour patch')) return '🍬';
    if (nameLower.includes('swedish fish')) return '🐟';
    if (nameLower.includes('skittles')) return '🌈';
    if (nameLower.includes('starburst')) return '⭐';
    if (nameLower.includes('jelly bean')) return '🫘';
    if (nameLower.includes('pretzel')) return '🥨';
    if (nameLower.includes('orange')) return '🍊';
    if (nameLower.includes('apple')) return '🍎';
    if (nameLower.includes('raisin')) return '🍇';
    if (nameLower.includes('fig')) return '🫐';
    if (nameLower.includes('apricot')) return '🍑';
    if (nameLower.includes('grape')) return '🍇';
    if (nameLower.includes('watermelon')) return '🍉';
    if (nameLower.includes('coconut')) return '🥥';
    if (nameLower.includes('maple')) return '🍁';
    if (nameLower.includes('honey')) return '🍯';
    if (nameLower.includes('graham')) return '🍪';
    if (nameLower.includes('animal crackers')) return '🐾';
    if (nameLower.includes('goldfish')) return '🐠';
    if (nameLower.includes('rice')) return '🍚';
    if (nameLower.includes('potato')) return '🥔';
    if (nameLower.includes('sweet potato')) return '🍠';
    if (nameLower.includes('oatmeal')) return '🥣';
    if (nameLower.includes('pb') || nameLower.includes('peanut')) return '🥜';
    
    // Category fallbacks
    switch (fuel.category) {
      case 'gel': return '🧪';
      case 'chew': return '🟦';
      case 'drink': return '🥤';
      case 'natural': return '🍃';
      case 'snack': return '🍪';
      default: return '⚡';
    }
  } catch (error) {
    return '⚡';
  }
};

export default function FuelCalculatorScreen() {
  const insets = useSafeAreaInsets();
  
  // Add error handling for store
  let selectedFuels: FuelItem[] = [];
  let customFuels: FuelItem[] = [];
  let addSelectedFuel: (fuel: FuelItem) => void = () => {};
  let removeSelectedFuel: (fuelId: string) => void = () => {};
  let addCustomFuel: (fuel: Omit<FuelItem, 'id' | 'isCustom'>) => void = () => {};
  
  try {
    const store = useFuelStore();
    selectedFuels = store.selectedFuels;
    customFuels = store.customFuels;
    addSelectedFuel = store.addSelectedFuel;
    removeSelectedFuel = store.removeSelectedFuel;
    addCustomFuel = store.addCustomFuel;
  } catch (error) {
    console.error('Store error:', error);
  }
  
  const [duration, setDuration] = useState('');
  const [intensity, setIntensity] = useState<'easy' | 'moderate' | 'hard'>('moderate');
  const [bodyWeight, setBodyWeight] = useState('');
  const [preRunMeal, setPreRunMeal] = useState<'none' | 'light' | 'full'>('none');
  const [recommendation, setRecommendation] = useState<FuelRecommendation | null>(null);
  
  // Modal states
  const [showFuelSelector, setShowFuelSelector] = useState(false);
  const [showCustomFuelForm, setShowCustomFuelForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<FuelItem['category'] | 'all'>('all');
  
  // Custom fuel form state
  const [customFuelForm, setCustomFuelForm] = useState({
    name: '',
    brand: '',
    category: 'gel' as FuelItem['category'],
    carbsPerServing: '',
    servingSize: '',
    calories: ''
  });

  const allFuels = React.useMemo(() => {
    try {
      return [...POPULAR_FUELS, ...customFuels];
    } catch (error) {
      console.error('Error loading fuels:', error);
      return customFuels;
    }
  }, [customFuels]);
  
  const filteredFuels = React.useMemo(() => {
    try {
      return selectedCategory === 'all' 
        ? allFuels 
        : allFuels.filter(fuel => fuel.category === selectedCategory);
    } catch (error) {
      console.error('Error filtering fuels:', error);
      return [];
    }
  }, [selectedCategory, allFuels]);

  const handleRemoveFuel = useCallback((fuelId: string) => {
    removeSelectedFuel(fuelId);
  }, [removeSelectedFuel]);

  const handleAddFuel = useCallback((fuel: FuelItem) => {
    addSelectedFuel(fuel);
  }, [addSelectedFuel]);

  const handleOpenFuelSelector = useCallback(() => {
    setShowFuelSelector(true);
  }, []);

  const handleCloseFuelSelector = useCallback(() => {
    setShowFuelSelector(false);
    setSelectedCategory('all');
  }, []);

  const handleOpenCustomForm = useCallback(() => {
    setShowFuelSelector(false);
    setTimeout(() => {
      setShowCustomFuelForm(true);
    }, 300);
  }, []);

  const handleCloseCustomForm = useCallback(() => {
    setShowCustomFuelForm(false);
    setCustomFuelForm({
      name: '',
      brand: '',
      category: 'gel',
      carbsPerServing: '',
      servingSize: '',
      calories: ''
    });
    setTimeout(() => {
      setShowFuelSelector(true);
    }, 300);
  }, []);

  const calculateFueling = useCallback(() => {
    const runMinutes = parseInt(duration);
    const weight = parseInt(bodyWeight) || 70;
    
    if (!runMinutes || runMinutes <= 0 || selectedFuels.length === 0) {
      Alert.alert('Missing Information', 'Please enter run duration and select at least one fuel source.');
      return;
    }

    // Proper sports nutrition guidelines based on research:
    // - No fueling needed for runs under 75 minutes
    // - 30-60g carbs per hour for runs 75 minutes to 2.5 hours
    // - Up to 90g carbs per hour for ultra-endurance (2.5+ hours)
    // - Start fueling at 45-75 minutes into the run, not immediately
    
    let totalCarbs = 0;
    const runHours = runMinutes / 60;
    
    if (runMinutes < 75) {
      // No additional fueling needed for runs under 75 minutes
      totalCarbs = 0;
    } else if (runMinutes <= 90) {
      // 75-90 minutes: 1 gel or equivalent (15-25g carbs)
      totalCarbs = intensity === 'hard' ? 25 : intensity === 'moderate' ? 20 : 15;
    } else if (runMinutes <= 120) {
      // 90-120 minutes: 1-2 gels (20-40g carbs total)
      const baseCarbs = intensity === 'hard' ? 35 : intensity === 'moderate' ? 30 : 25;
      totalCarbs = Math.round(baseCarbs);
    } else if (runMinutes <= 180) {
      // 2-3 hours: 30-50g carbs per hour after first hour
      const fuelingHours = (runMinutes - 75) / 60; // Start fueling after 75 minutes
      let carbsPerHour = intensity === 'hard' ? 45 : intensity === 'moderate' ? 40 : 35;
      totalCarbs = Math.round(fuelingHours * carbsPerHour);
    } else {
      // 3+ hours (ultra distance): 50-70g carbs per hour after first hour
      const fuelingHours = (runMinutes - 75) / 60;
      let carbsPerHour = intensity === 'hard' ? 65 : intensity === 'moderate' ? 55 : 50;
      totalCarbs = Math.round(fuelingHours * carbsPerHour);
    }

    // Slight adjustment for body weight (more conservative)
    const weightFactor = Math.max(0.85, Math.min(1.15, weight / 70));
    totalCarbs = Math.round(totalCarbs * weightFactor);

    // Calculate fuel plans
    const fuelPlans = calculateFuelPlans(totalCarbs, selectedFuels, runMinutes);

    setRecommendation({
      targetCarbs: totalCarbs,
      fuelPlans,
      runMinutes,
      fuelingStartTime: Math.max(45, Math.min(75, runMinutes * 0.3)) // Start between 45-75 min
    });
  }, [duration, bodyWeight, intensity, selectedFuels]);

  const calculateFuelPlans = (targetCarbs: number, fuels: FuelItem[], runMinutes: number) => {
    const plans: {
      type: 'combination' | 'single-source';
      totalCarbs: number;
      items: { item: FuelItem; quantity: number; totalCarbs: number }[];
      description: string;
    }[] = [];

    // Plan 1: Single fuel source plans (each fuel by itself)
    fuels.forEach(fuel => {
      const quantity = Math.ceil(targetCarbs / fuel.carbsPerServing);
      const totalCarbs = quantity * fuel.carbsPerServing;
      
      plans.push({
        type: 'single-source',
        totalCarbs,
        items: [{ item: fuel, quantity, totalCarbs }],
        description: `Use only ${fuel.brand ? fuel.brand + ' ' + fuel.name : fuel.name}`
      });
    });

    // Plan 2: Optimal combination plan (use all selected fuels together)
    if (fuels.length > 1) {
      const sortedFuels = [...fuels].sort((a, b) => b.carbsPerServing - a.carbsPerServing);
      const combinationItems: { item: FuelItem; quantity: number; totalCarbs: number }[] = [];
      let remainingCarbs = targetCarbs;

      for (const fuel of sortedFuels) {
        if (remainingCarbs <= 0) break;
        
        const quantity = Math.floor(remainingCarbs / fuel.carbsPerServing);
        if (quantity > 0) {
          const carbsFromThisFuel = quantity * fuel.carbsPerServing;
          combinationItems.push({
            item: fuel,
            quantity,
            totalCarbs: carbsFromThisFuel
          });
          remainingCarbs -= carbsFromThisFuel;
        }
      }

      // If there are still remaining carbs, add one more serving of the best fuel
      if (remainingCarbs > 0 && sortedFuels.length > 0) {
        const bestFuel = sortedFuels.find(f => f.carbsPerServing >= remainingCarbs) || sortedFuels[sortedFuels.length - 1];
        const existingEntry = combinationItems.find(b => b.item.id === bestFuel.id);
        
        if (existingEntry) {
          existingEntry.quantity += 1;
          existingEntry.totalCarbs += bestFuel.carbsPerServing;
        } else {
          combinationItems.push({
            item: bestFuel,
            quantity: 1,
            totalCarbs: bestFuel.carbsPerServing
          });
        }
      }

      const combinationTotal = combinationItems.reduce((sum, item) => sum + item.totalCarbs, 0);
      
      plans.push({
        type: 'combination',
        totalCarbs: combinationTotal,
        items: combinationItems,
        description: 'Optimal mix using all your selected fuels'
      });
    }

    // Sort plans by how close they are to target and return top 3
    return plans
      .sort((a, b) => Math.abs(a.totalCarbs - targetCarbs) - Math.abs(b.totalCarbs - targetCarbs))
      .slice(0, 3);
  };

  const addCustomFuelHandler = useCallback(() => {
    if (!customFuelForm.name || !customFuelForm.carbsPerServing || !customFuelForm.servingSize) {
      Alert.alert('Missing Fields', 'Please fill in the required fields: name, carbs per serving, and serving size.');
      return;
    }

    addCustomFuel({
      name: customFuelForm.name,
      brand: customFuelForm.brand || undefined,
      category: customFuelForm.category,
      carbsPerServing: parseInt(customFuelForm.carbsPerServing),
      servingSize: customFuelForm.servingSize,
      calories: parseInt(customFuelForm.calories) || 0
    });

    setShowCustomFuelForm(false);
    setCustomFuelForm({
      name: '',
      brand: '',
      category: 'gel',
      carbsPerServing: '',
      servingSize: '',
      calories: ''
    });
    setTimeout(() => {
      setShowFuelSelector(true);
    }, 300);
  }, [customFuelForm, addCustomFuel, handleCloseCustomForm]);

  const handleIntensityChange = useCallback((level: 'easy' | 'moderate' | 'hard') => {
    setIntensity(level);
  }, []);

  const getIntensityColor = (level: 'easy' | 'moderate' | 'hard') => {
    if (level === intensity) {
      switch (level) {
        case 'easy': return 'bg-green-500';
        case 'moderate': return 'bg-yellow-500';
        case 'hard': return 'bg-red-500';
      }
    }
    return 'bg-gray-200';
  };

  const getIntensityTextColor = (level: 'easy' | 'moderate' | 'hard') => {
    return level === intensity ? 'text-white' : 'text-gray-600';
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-white">
        <ScrollView 
          className="flex-1"
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-6 pt-8">
            {/* Your Fuel Sources Section */}
            <View className="mb-8">
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-xl font-bold text-gray-900">
                  Your Fuel Sources
                </Text>
                <Pressable
                  onPress={handleOpenFuelSelector}
                  className="bg-blue-500 px-4 py-2 rounded-lg active:bg-blue-600"
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text className="text-white font-semibold">Add Fuel</Text>
                </Pressable>
              </View>

              {selectedFuels.length === 0 ? (
                <View className="bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-200">
                  <Text className="text-gray-500 text-center text-base">
                    Add your available fuel sources to get personalized recommendations
                  </Text>
                </View>
              ) : (
                <View className="space-y-3">
                  {selectedFuels.map((fuel) => (
                    <View key={fuel.id} className="bg-gray-50 rounded-lg p-4 flex-row items-center">
                      <View 
                        className="w-8 h-8 rounded-full items-center justify-center mr-3"
                        style={{ backgroundColor: getCategoryColor(fuel.category) }}
                      >
                        <Ionicons name={getCategoryIcon(fuel.category) as any} size={16} color="white" />
                      </View>
                      <View className="flex-1">
                        <Text className="font-semibold text-gray-900">
                          {fuel.brand ? `${fuel.brand} ${fuel.name}` : fuel.name}
                        </Text>
                        <Text className="text-sm text-gray-600">
                          {fuel.carbsPerServing}g carbs per {fuel.servingSize}
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => handleRemoveFuel(fuel.id)}
                        className="p-2 active:bg-gray-200 rounded-full"
                        hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
                      >
                        <Ionicons name="close" size={20} color="#EF4444" />
                      </Pressable>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* Run Details */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Run Duration (minutes)
              </Text>
              <TextInput
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-lg"
                placeholder="e.g., 30, 60, 120"
                value={duration}
                onChangeText={setDuration}
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Body Weight (kg) - Optional
              </Text>
              <TextInput
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-lg"
                placeholder="e.g., 154"
                value={bodyWeight}
                onChangeText={setBodyWeight}
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Run Intensity
              </Text>
              <View className="flex-row space-x-3">
                {(['easy', 'moderate', 'hard'] as const).map((level) => (
                  <Pressable
                    key={level}
                    onPress={() => handleIntensityChange(level)}
                    className={cn(
                      "flex-1 py-3 px-4 rounded-xl items-center active:opacity-70",
                      getIntensityColor(level)
                    )}
                    hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
                  >
                    <Text className={cn("font-semibold capitalize", getIntensityTextColor(level))}>
                      {level}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Pre-Run Meal Selection */}
            <View className="mb-8">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Pre-Run Meal
              </Text>
              <Text className="text-sm text-gray-600 mb-4">
                Did you eat before your run? This affects how much fuel you'll need.
              </Text>
              <View className="space-y-3">
                {[
                  { key: 'none', label: 'No meal', desc: 'Running on empty or just coffee', emoji: '🚫' },
                  { key: 'light', label: 'Light snack', desc: 'Banana, toast, or small snack (1-2 hrs before)', emoji: '🍌' },
                  { key: 'full', label: 'Full meal', desc: 'Substantial meal like oatmeal or bagel (2-4 hrs before)', emoji: '🥯' }
                ].map((meal) => (
                  <Pressable
                    key={meal.key}
                    onPress={() => setPreRunMeal(meal.key as 'none' | 'light' | 'full')}
                    className={cn(
                      "p-4 rounded-xl border-2 active:opacity-70",
                      preRunMeal === meal.key 
                        ? "bg-green-50 border-green-500" 
                        : "bg-gray-50 border-gray-200"
                    )}
                    hitSlop={{ top: 2, bottom: 2, left: 2, right: 2 }}
                  >
                    <View className="flex-row items-center">
                      <Text className="text-2xl mr-3">{meal.emoji}</Text>
                      <View className="flex-1">
                        <Text className={cn(
                          "font-semibold mb-1",
                          preRunMeal === meal.key ? "text-green-900" : "text-gray-900"
                        )}>
                          {meal.label}
                        </Text>
                        <Text className={cn(
                          "text-sm",
                          preRunMeal === meal.key ? "text-green-700" : "text-gray-600"
                        )}>
                          {meal.desc}
                        </Text>
                      </View>
                      {preRunMeal === meal.key && (
                        <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                      )}
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>

            <Pressable
              onPress={calculateFueling}
              className={cn(
                "py-4 rounded-xl mb-8 active:opacity-70",
                (!duration || selectedFuels.length === 0) ? "bg-gray-300" : "bg-blue-500"
              )}
              disabled={!duration || selectedFuels.length === 0}
              hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
            >
              <Text className={cn(
                "text-center text-lg font-semibold",
                (!duration || selectedFuels.length === 0) ? "text-gray-500" : "text-white"
              )}>
                Calculate Your Fuel Plan
              </Text>
            </Pressable>

            {/* Results */}
            {recommendation && (
              <View className="bg-blue-50 rounded-xl p-6">
                <View className="flex-row items-center mb-4">
                  <Ionicons name="calculator" size={24} color="#3B82F6" />
                  <Text className="text-xl font-bold text-gray-900 ml-2">
                    Your Fuel Options
                  </Text>
                </View>

                <View className="bg-white rounded-lg p-4 mb-4">
                  <Text className="text-2xl font-bold text-blue-600 mb-2">
                    {recommendation.targetCarbs}g carbohydrates needed
                  </Text>
                  <Text className="text-gray-600 text-base mb-2">
                    Based on your {duration}-minute {intensity} intensity run
                  </Text>
                  {preRunMeal !== 'none' && (
                    <View className="bg-green-100 rounded-lg p-3 mt-2">
                      <View className="flex-row items-center">
                        <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                        <Text className="text-green-800 text-sm font-semibold ml-2">
                          Pre-run meal accounted for
                        </Text>
                      </View>
                      <Text className="text-green-700 text-xs mt-1">
                        {preRunMeal === 'light' 
                          ? 'Reduced fuel needs due to light snack consumed before run'
                          : 'Significantly reduced fuel needs due to full meal consumed before run'
                        }
                      </Text>
                    </View>
                  )}
                  {recommendation.totalCarbs === 0 && (
                    <View className="bg-blue-100 rounded-lg p-3 mt-2">
                      <View className="flex-row items-center">
                        <Ionicons name="happy" size={16} color="#3B82F6" />
                        <Text className="text-blue-800 text-sm font-semibold ml-2">
                          No additional fuel needed!
                        </Text>
                      </View>
                      <Text className="text-blue-700 text-xs mt-1">
                        Your pre-run meal provides enough energy for this duration. Just stay hydrated!
                      </Text>
                    </View>
                  )}
                </View>

                <Text className="text-lg font-bold text-gray-900 mb-4 mt-4">
                  Choose ONE of these fueling strategies:
                </Text>

                {recommendation.fuelPlans && recommendation.fuelPlans.map((plan, planIndex) => (
                  <View key={planIndex} className="mb-6">
                    <View className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
                      {/* Plan Header */}
                      <View className={cn(
                        "p-4 border-b border-gray-200",
                        plan.type === 'combination' ? "bg-green-50" : "bg-blue-50"
                      )}>
                        <View className="flex-row items-center justify-between">
                          <View className="flex-1">
                            <Text className="text-lg font-bold text-gray-900 mb-1">
                              Option {planIndex + 1}: {plan.type === 'combination' ? '🔥 Mix Strategy' : '⚡ Single Fuel'}
                            </Text>
                            <Text className="text-sm text-gray-600">
                              {plan.description}
                            </Text>
                          </View>
                          <View className="items-center">
                            <Text className="text-xl font-bold text-blue-600">
                              {plan.totalCarbs}g
                            </Text>
                          </View>
                        </View>
                      </View>

                      {/* Plan Items */}
                      <View className="p-4">

                        
                        {plan.items.map((fuel) => (
                          <View key={fuel.item.id} className="flex-row items-center p-3 mb-2 bg-gray-50 rounded-lg">
                            <Text className="text-3xl mr-3">{getFuelEmoji(fuel.item)}</Text>
                            
                            <View className="flex-1">
                              <Text className="font-semibold text-gray-900">
                                {fuel.item.brand ? `${fuel.item.brand} ${fuel.item.name}` : fuel.item.name}
                              </Text>
                              <Text className="text-sm text-gray-600">
                                {fuel.quantity} servings • {fuel.totalCarbs}g carbs • {fuel.item.calories * fuel.quantity} cal
                              </Text>
                            </View>

                            <Text className="text-2xl font-bold text-blue-600">
                              {fuel.quantity}x
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  </View>
                ))}

                <View className="bg-amber-50 rounded-lg p-4 mt-4 border border-amber-200">
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="bulb" size={20} color="#F59E0B" />
                    <Text className="text-base font-semibold text-amber-800 ml-2">
                      Fueling Tips
                    </Text>
                  </View>
                  <Text className="text-amber-800 text-sm">
                    • Pick ONE strategy that matches what you have available
                    {'\n'}• "Mix Strategy" = eat all items together throughout your run
                    {'\n'}• "Single Fuel" = use only that one fuel source
                    {'\n'}• Start fueling 30-60 minutes into longer runs
                    {'\n'}• Practice your chosen strategy during training runs
                  </Text>
                </View>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Fuel Selector Modal */}
        <Modal 
          visible={showFuelSelector} 
          animationType="slide" 
          presentationStyle="pageSheet"
          onRequestClose={handleCloseFuelSelector}
        >
          <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
            <View className="flex-row items-center justify-between p-4 border-b border-gray-200">
              <Pressable 
                onPress={handleCloseFuelSelector}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text className="text-blue-500 text-lg font-semibold">Cancel</Text>
              </Pressable>
              <Text className="text-lg font-bold text-gray-900">Add Fuel Sources</Text>
              <Pressable 
                onPress={handleOpenCustomForm}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text className="text-blue-500 text-lg font-semibold">Custom</Text>
              </Pressable>
            </View>

            {/* Category Filter */}
            <View className="p-4">
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row space-x-3">
                  {(['all', 'gel', 'chew', 'drink', 'natural', 'snack'] as const).map((category) => (
                    <Pressable
                      key={category}
                      onPress={() => setSelectedCategory(category)}
                      className={cn(
                        "px-4 py-2 rounded-full border active:opacity-70",
                        selectedCategory === category 
                          ? "bg-blue-500 border-blue-500" 
                          : "bg-white border-gray-300"
                      )}
                      hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
                    >
                      <Text className={cn(
                        "font-semibold capitalize text-center",
                        selectedCategory === category ? "text-white" : "text-gray-700"
                      )}>
                        {category}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </View>

            <ScrollView className="flex-1">
              <View className="p-4 space-y-3">
                {filteredFuels.map((fuel) => {
                  const isSelected = selectedFuels.some(f => f.id === fuel.id);
                  return (
                    <Pressable
                      key={fuel.id}
                      onPress={() => isSelected ? handleRemoveFuel(fuel.id) : handleAddFuel(fuel)}
                      className={cn(
                        "p-4 rounded-lg border-2 active:opacity-70",
                        isSelected ? "bg-blue-50 border-blue-500" : "bg-white border-gray-200"
                      )}
                      hitSlop={{ top: 2, bottom: 2, left: 2, right: 2 }}
                    >
                      <View className="flex-row items-center">
                        <View 
                          className="w-10 h-10 rounded-full items-center justify-center mr-3"
                          style={{ backgroundColor: getCategoryColor(fuel.category) }}
                        >
                          <Ionicons name={getCategoryIcon(fuel.category) as any} size={20} color="white" />
                        </View>
                        <View className="flex-1">
                          <Text className="font-semibold text-gray-900">
                            {fuel.brand ? `${fuel.brand} ${fuel.name}` : fuel.name}
                            {fuel.isCustom && <Text className="text-blue-500"> (Custom)</Text>}
                          </Text>
                          <Text className="text-sm text-gray-600">
                            {fuel.carbsPerServing}g carbs • {fuel.servingSize} • {fuel.calories} cal
                          </Text>
                        </View>
                        {isSelected && (
                          <Ionicons name="checkmark-circle" size={24} color="#3B82F6" />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </Modal>

        {/* Custom Fuel Form Modal */}
        <Modal 
          visible={showCustomFuelForm} 
          animationType="slide" 
          presentationStyle="pageSheet"
          onRequestClose={handleCloseCustomForm}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
              <View className="flex-row items-center justify-between p-4 border-b border-gray-200">
                <Pressable 
                  onPress={handleCloseCustomForm}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text className="text-blue-500 text-lg font-semibold">Cancel</Text>
                </Pressable>
                <Text className="text-lg font-bold text-gray-900">Add Custom Fuel</Text>
                <Pressable 
                  onPress={addCustomFuelHandler}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text className="text-blue-500 text-lg font-semibold">Add</Text>
                </Pressable>
              </View>

              <ScrollView 
                className="flex-1 p-4"
                keyboardShouldPersistTaps="handled"
              >
                <View className="space-y-6">
                  <View>
                    <Text className="text-base font-semibold text-gray-900 mb-2">Name *</Text>
                    <TextInput
                      className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3"
                      placeholder="e.g., Energy Gel, Banana"
                      value={customFuelForm.name}
                      onChangeText={(text) => setCustomFuelForm(prev => ({ ...prev, name: text }))}
                    />
                  </View>

                  <View>
                    <Text className="text-base font-semibold text-gray-900 mb-2">Brand (Optional)</Text>
                    <TextInput
                      className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3"
                      placeholder="e.g., GU, Clif, Gatorade"
                      value={customFuelForm.brand}
                      onChangeText={(text) => setCustomFuelForm(prev => ({ ...prev, brand: text }))}
                    />
                  </View>

                  <View>
                    <Text className="text-base font-semibold text-gray-900 mb-3">Category</Text>
                    <View className="flex-row flex-wrap gap-2">
                      {(['gel', 'chew', 'drink', 'natural', 'snack'] as const).map((category) => (
                        <Pressable
                          key={category}
                          onPress={() => setCustomFuelForm(prev => ({ ...prev, category }))}
                          className={cn(
                            "px-4 py-2 rounded-lg border active:opacity-70",
                            customFuelForm.category === category 
                              ? "bg-blue-500 border-blue-500" 
                              : "bg-white border-gray-300"
                          )}
                          hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
                        >
                          <Text className={cn(
                            "font-semibold capitalize",
                            customFuelForm.category === category ? "text-white" : "text-gray-700"
                          )}>
                            {category}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>

                  <View>
                    <Text className="text-base font-semibold text-gray-900 mb-2">Carbs per Serving (g) *</Text>
                    <TextInput
                      className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3"
                      placeholder="e.g., 25"
                      value={customFuelForm.carbsPerServing}
                      onChangeText={(text) => setCustomFuelForm(prev => ({ ...prev, carbsPerServing: text }))}
                      keyboardType="numeric"
                    />
                  </View>

                  <View>
                    <Text className="text-base font-semibold text-gray-900 mb-2">Serving Size *</Text>
                    <TextInput
                      className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3"
                      placeholder="e.g., 1 packet, 1 medium banana"
                      value={customFuelForm.servingSize}
                      onChangeText={(text) => setCustomFuelForm(prev => ({ ...prev, servingSize: text }))}
                    />
                  </View>

                  <View>
                    <Text className="text-base font-semibold text-gray-900 mb-2">Calories (Optional)</Text>
                    <TextInput
                      className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3"
                      placeholder="e.g., 100"
                      value={customFuelForm.calories}
                      onChangeText={(text) => setCustomFuelForm(prev => ({ ...prev, calories: text }))}
                      keyboardType="numeric"
                    />
                  </View>
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </TouchableWithoutFeedback>
  );
}