import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { cn } from '../utils/cn';

interface FuelRecommendation {
  carbs: number;
  gels: number;
  alternatives: string[];
}

export default function FuelCalculatorScreen() {
  const insets = useSafeAreaInsets();
  const [miles, setMiles] = useState('');
  const [intensity, setIntensity] = useState<'easy' | 'moderate' | 'hard'>('moderate');
  const [bodyWeight, setBodyWeight] = useState('');
  const [recommendation, setRecommendation] = useState<FuelRecommendation | null>(null);

  const calculateFueling = () => {
    const runMiles = parseFloat(miles);
    const weightLbs = parseInt(bodyWeight) || 154; // Default 154lbs (70kg) if not provided
    const weightKg = weightLbs / 2.205; // Convert pounds to kg
    
    if (!runMiles || runMiles <= 0) return;

    // Estimate run duration based on miles and intensity
    let paceMinutesPerMile = 9; // Base moderate pace
    if (intensity === 'easy') paceMinutesPerMile = 10;
    if (intensity === 'hard') paceMinutesPerMile = 7.5;
    
    const runMinutes = runMiles * paceMinutesPerMile;

    // Carb needs based on duration and intensity
    let carbsPerHour = 30; // Base for easy runs
    if (intensity === 'moderate') carbsPerHour = 40;
    if (intensity === 'hard') carbsPerHour = 60;

    // Adjust for body weight (larger athletes need more fuel)
    const weightFactor = weightKg / 70;
    carbsPerHour *= weightFactor;

    const totalCarbs = Math.round((carbsPerHour * runMinutes) / 60);
    const gelsNeeded = Math.ceil(totalCarbs / 25); // Most gels have ~25g carbs

    const alternatives = [];
    if (totalCarbs >= 15) {
      alternatives.push(`${Math.ceil(totalCarbs / 15)} dates (15g carbs each)`);
      alternatives.push(`${Math.ceil(totalCarbs / 20)} bananas (20g carbs each)`);
      alternatives.push(`${Math.ceil(totalCarbs / 30)} sports drinks (30g carbs per serving)`);
    }

    setRecommendation({
      carbs: totalCarbs,
      gels: gelsNeeded,
      alternatives
    });
  };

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
    <ScrollView 
      className="flex-1 bg-white"
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
    >
      <View className="px-6 pt-8">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Fuel Calculator
          </Text>
          <Text className="text-gray-600 text-base">
            Calculate your carbohydrate needs for optimal running performance
          </Text>
        </View>

        {/* Miles Input */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Run Distance (miles)
          </Text>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-lg"
            placeholder="e.g., 3, 6.2, 13.1, 26.2"
            value={miles}
            onChangeText={setMiles}
            keyboardType="numeric"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Body Weight Input */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Body Weight (lbs) - Optional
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

        {/* Intensity Selection */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Run Intensity
          </Text>
          <View className="flex-row justify-between space-x-3">
            {(['easy', 'moderate', 'hard'] as const).map((level) => (
              <Pressable
                key={level}
                onPress={() => setIntensity(level)}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl items-center",
                  getIntensityColor(level)
                )}
              >
                <Text className={cn("font-semibold capitalize", getIntensityTextColor(level))}>
                  {level}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Calculate Button */}
        <Pressable
          onPress={calculateFueling}
          className="bg-blue-500 py-4 rounded-xl mb-8"
          disabled={!miles}
        >
          <Text className="text-white text-center text-lg font-semibold">
            Calculate Fuel Needs
          </Text>
        </Pressable>

        {/* Results */}
        {recommendation && (
          <View className="bg-blue-50 rounded-xl p-6">
            <View className="flex-row items-center mb-4">
              <Ionicons name="calculator" size={24} color="#3B82F6" />
              <Text className="text-xl font-bold text-gray-900 ml-2">
                Your Fuel Plan
              </Text>
            </View>

            {/* Main Recommendation */}
            <View className="bg-white rounded-lg p-4 mb-4">
              <Text className="text-2xl font-bold text-blue-600 mb-2">
                {recommendation.carbs}g carbohydrates
              </Text>
              <Text className="text-gray-600 text-base">
                Total carbs needed for your {miles}-mile run
              </Text>
            </View>

            {/* Energy Gels */}
            <View className="bg-white rounded-lg p-4 mb-4">
              <View className="flex-row items-center mb-2">
                <Ionicons name="flash" size={20} color="#F59E0B" />
                <Text className="text-lg font-semibold text-gray-900 ml-2">
                  Energy Gels
                </Text>
              </View>
              <Text className="text-xl font-bold text-amber-600">
                {recommendation.gels} gel{recommendation.gels !== 1 ? 's' : ''}
              </Text>
              <Text className="text-gray-600 text-sm mt-1">
                (25g carbs per gel)
              </Text>
            </View>

            {/* Alternatives */}
            {recommendation.alternatives.length > 0 && (
              <View className="bg-white rounded-lg p-4">
                <View className="flex-row items-center mb-3">
                  <Ionicons name="leaf" size={20} color="#10B981" />
                  <Text className="text-lg font-semibold text-gray-900 ml-2">
                    Natural Alternatives
                  </Text>
                </View>
                {recommendation.alternatives.map((alt, index) => (
                  <Text key={index} className="text-gray-700 mb-1">
                    • {alt}
                  </Text>
                ))}
              </View>
            )}

            {/* Tips */}
            <View className="bg-amber-50 rounded-lg p-4 mt-4 border border-amber-200">
              <View className="flex-row items-center mb-2">
                <Ionicons name="bulb" size={20} color="#F59E0B" />
                <Text className="text-base font-semibold text-amber-800 ml-2">
                  Pro Tips
                </Text>
              </View>
              <Text className="text-amber-800 text-sm">
                • Start fueling 30-60 minutes into your run
                {'\n'}• Consume 15-30g carbs every 15-30 minutes
                {'\n'}• Practice your fueling strategy during training runs
                {'\n'}• Always pair with adequate hydration
              </Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}