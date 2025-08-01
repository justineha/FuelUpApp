import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, Modal, Alert, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { cn } from '../utils/cn';
import { FuelItem, FuelRecommendation } from '../types/fuel';
import { POPULAR_FUELS, getCategoryIcon, getCategoryColor } from '../utils/fuelDatabase';
import { useFuelStore } from '../state/fuelStore';

const getFuelEmoji = (fuel: FuelItem): string => {
  if (fuel.brand?.toLowerCase().includes('gu')) return '🧪';
  if (fuel.brand?.toLowerCase().includes('clif')) return '🍫';
  if (fuel.brand?.toLowerCase().includes('gatorade')) return '🥤';
  if (fuel.brand?.toLowerCase().includes('maurten')) return '💧';
  if (fuel.name.toLowerCase().includes('banana')) return '🍌';
  if (fuel.name.toLowerCase().includes('date')) return '🟤';
  if (fuel.name.toLowerCase().includes('pop-tart')) return '🧇';
  if (fuel.name.toLowerCase().includes('gummy')) return '🐻';
  if (fuel.name.toLowerCase().includes('sour')) return '🍬';
  if (fuel.name.toLowerCase().includes('pretzel')) return '🥨';
  if (fuel.name.toLowerCase().includes('orange')) return '🍊';
  if (fuel.name.toLowerCase().includes('apple')) return '🍎';
  if (fuel.name.toLowerCase().includes('raisin')) return '🍇';
  
  switch (fuel.category) {
    case 'gel': return '🧪';
    case 'chew': return '🟦';
    case 'drink': return '🥤';
    case 'natural': return '🍃';
    case 'snack': return '🍪';
    default: return '⚡';
  }
};

export default function FuelCalculatorScreen() {
  const insets = useSafeAreaInsets();
  const { selectedFuels, customFuels, addSelectedFuel, removeSelectedFuel, addCustomFuel } = useFuelStore();
  
  const [duration, setDuration] = useState('');
  const [intensity, setIntensity] = useState<'easy' | 'moderate' | 'hard'>('moderate');
  const [bodyWeight, setBodyWeight] = useState('');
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

  const allFuels = [...POPULAR_FUELS, ...customFuels];
  const filteredFuels = selectedCategory === 'all' 
    ? allFuels 
    : allFuels.filter(fuel => fuel.category === selectedCategory);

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

    // Calculate total carb needs
    let carbsPerHour = 30;
    if (intensity === 'moderate') carbsPerHour = 40;
    if (intensity === 'hard') carbsPerHour = 60;

    const weightFactor = weight / 70;
    carbsPerHour *= weightFactor;
    const totalCarbs = Math.round((carbsPerHour * runMinutes) / 60);

    // Calculate optimal fuel breakdown
    const fuelBreakdown = calculateOptimalFuelBreakdown(totalCarbs, selectedFuels);

    setRecommendation({
      totalCarbs,
      fuelBreakdown
    });
  }, [duration, bodyWeight, intensity, selectedFuels]);

  const calculateOptimalFuelBreakdown = (totalCarbs: number, fuels: FuelItem[]) => {
    // Sort fuels by carbs per serving (descending) for optimal distribution
    const sortedFuels = [...fuels].sort((a, b) => b.carbsPerServing - a.carbsPerServing);
    const breakdown: { item: FuelItem; quantity: number; totalCarbs: number }[] = [];
    let remainingCarbs = totalCarbs;

    for (const fuel of sortedFuels) {
      if (remainingCarbs <= 0) break;
      
      const quantity = Math.floor(remainingCarbs / fuel.carbsPerServing);
      if (quantity > 0) {
        const carbsFromThisFuel = quantity * fuel.carbsPerServing;
        breakdown.push({
          item: fuel,
          quantity,
          totalCarbs: carbsFromThisFuel
        });
        remainingCarbs -= carbsFromThisFuel;
      }
    }

    // If there are still remaining carbs, add one more serving of the most suitable fuel
    if (remainingCarbs > 0 && sortedFuels.length > 0) {
      const bestFuel = sortedFuels.find(f => f.carbsPerServing >= remainingCarbs) || sortedFuels[sortedFuels.length - 1];
      const existingEntry = breakdown.find(b => b.item.id === bestFuel.id);
      
      if (existingEntry) {
        existingEntry.quantity += 1;
        existingEntry.totalCarbs += bestFuel.carbsPerServing;
      } else {
        breakdown.push({
          item: bestFuel,
          quantity: 1,
          totalCarbs: bestFuel.carbsPerServing
        });
      }
    }

    return breakdown;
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
                placeholder="e.g., 70"
                value={bodyWeight}
                onChangeText={setBodyWeight}
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View className="mb-8">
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
                    Your Personalized Fuel Plan
                  </Text>
                </View>

                <View className="bg-white rounded-lg p-4 mb-4">
                  <Text className="text-2xl font-bold text-blue-600 mb-2">
                    {recommendation.totalCarbs}g carbohydrates needed
                  </Text>
                  <Text className="text-gray-600 text-base">
                    Based on your {duration}-minute {intensity} intensity run
                  </Text>
                </View>

                {recommendation.fuelBreakdown.map((fuel) => (
                  <View key={fuel.item.id} className="bg-white rounded-lg p-4 mb-3 border border-gray-100">
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center flex-1">
                        <View className="mr-3 items-center">
                          <Text className="text-3xl mb-1">{getFuelEmoji(fuel.item)}</Text>
                          <View 
                            className="w-6 h-6 rounded-full items-center justify-center"
                            style={{ backgroundColor: getCategoryColor(fuel.item.category) }}
                          >
                            <Text className="text-white text-xs font-bold">{fuel.quantity}</Text>
                          </View>
                        </View>
                        <View className="flex-1">
                          <Text className="font-semibold text-gray-900 text-base">
                            {fuel.item.brand ? `${fuel.item.brand} ${fuel.item.name}` : fuel.item.name}
                          </Text>
                          <Text className="text-sm text-gray-600 mb-1">
                            {fuel.item.carbsPerServing}g carbs per {fuel.item.servingSize}
                          </Text>
                          <View className="flex-row items-center">
                            <Text className="text-xs text-blue-600 font-semibold mr-2">
                              Total: {fuel.totalCarbs}g carbs
                            </Text>
                            <Text className="text-xs text-gray-500">
                              • {fuel.item.calories * fuel.quantity} cal
                            </Text>
                          </View>
                        </View>
                      </View>
                      <View className="items-center">
                        <Text className="text-2xl font-bold text-blue-600 mb-1">
                          {fuel.quantity}x
                        </Text>
                        <View className="bg-blue-100 px-2 py-1 rounded-full">
                          <Text className="text-xs font-semibold text-blue-700">
                            {Math.round((fuel.totalCarbs / recommendation.totalCarbs) * 100)}%
                          </Text>
                        </View>
                      </View>
                    </View>
                    
                    {/* Visual fuel representation */}
                    <View className="mt-3 flex-row items-center">
                      <Text className="text-gray-500 text-xs mr-2">Fuel timing:</Text>
                      <View className="flex-row flex-1">
                        {Array.from({ length: fuel.quantity }, (_, i) => (
                          <View key={i} className="flex-row items-center mr-1">
                            <Text className="text-lg">{getFuelEmoji(fuel.item)}</Text>
                            {i < fuel.quantity - 1 && (
                              <Text className="text-gray-400 text-xs mx-1">→</Text>
                            )}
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
                    • Start fueling 30-60 minutes into your run
                    {'\n'}• Consume fuel every 15-30 minutes during longer runs
                    {'\n'}• Practice your fueling strategy during training runs
                    {'\n'}• Always pair with adequate hydration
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