import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <ScrollView 
      className="flex-1 bg-white"
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
    >
      <View className="px-6 pt-12">
        {/* Hero Section */}
        <View className="items-center mb-10">
          <View className="bg-blue-100 rounded-full p-6 mb-6">
            <Ionicons name="flash" size={48} color="#3B82F6" />
          </View>
          <Text className="text-4xl font-bold text-gray-900 text-center mb-4">
            FuelUp
          </Text>
          <Text className="text-lg text-gray-600 text-center leading-relaxed">
            Science-based fueling calculator for optimal running performance
          </Text>
        </View>

        {/* Science Facts */}
        <View className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-100">
          <View className="flex-row items-center mb-4">
            <Ionicons name="flask" size={24} color="#3B82F6" />
            <Text className="text-lg font-bold text-gray-900 ml-2">
              The Science
            </Text>
          </View>
          <View className="space-y-3">
            <Text className="text-gray-700 text-sm">
              <Text className="font-semibold">30-60g carbs/hour</Text> - Optimal intake for runs over 75 minutes
            </Text>
            <Text className="text-gray-700 text-sm">
              <Text className="font-semibold">Glycogen depletion</Text> occurs after 90-120 minutes of running
            </Text>
            <Text className="text-gray-700 text-sm">
              <Text className="font-semibold">Performance drops 25%</Text> when muscle glycogen is depleted
            </Text>
          </View>
        </View>

        {/* Fueling Guidelines */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-gray-900 mb-6 text-center">
            Evidence-Based Fueling Guidelines
          </Text>
          
          <View className="space-y-4">
            <View className="bg-green-50 rounded-xl p-4 border border-green-200">
              <View className="flex-row items-start">
                <View className="bg-green-100 rounded-full p-2 mr-3 mt-1">
                  <Ionicons name="time" size={16} color="#059669" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-green-900 mb-1">
                    Runs Under 75 Minutes
                  </Text>
                  <Text className="text-green-800 text-sm">
                    Water only. Your glycogen stores are sufficient for performance.
                  </Text>
                </View>
              </View>
            </View>

            <View className="bg-amber-50 rounded-xl p-4 border border-amber-200">
              <View className="flex-row items-start">
                <View className="bg-amber-100 rounded-full p-2 mr-3 mt-1">
                  <Ionicons name="nutrition" size={16} color="#D97706" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-amber-900 mb-1">
                    75-150 Minutes (30g/hour)
                  </Text>
                  <Text className="text-amber-800 text-sm">
                    Single carb source. Start fueling after 30-45 minutes.
                  </Text>
                </View>
              </View>
            </View>

            <View className="bg-red-50 rounded-xl p-4 border border-red-200">
              <View className="flex-row items-start">
                <View className="bg-red-100 rounded-full p-2 mr-3 mt-1">
                  <Ionicons name="flash" size={16} color="#DC2626" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-red-900 mb-1">
                    Over 150 Minutes (60g/hour)
                  </Text>
                  <Text className="text-red-800 text-sm">
                    Multiple carb sources (glucose + fructose) maximize absorption.
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Physiological Benefits */}
        <View className="mb-10">
          <Text className="text-xl font-bold text-gray-900 mb-6 text-center">
            Physiological Impact
          </Text>
          
          <View className="space-y-4">
            <View className="flex-row items-start">
              <View className="bg-blue-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="battery-charging" size={16} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Maintains Blood Glucose
                </Text>
                <Text className="text-gray-600 text-sm">
                  Prevents hypoglycemia and central nervous system fatigue
                </Text>
              </View>
            </View>

            <View className="flex-row items-start">
              <View className="bg-purple-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="fitness" size={16} color="#8B5CF6" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Spares Muscle Glycogen
                </Text>
                <Text className="text-gray-600 text-sm">
                  Preserves stored energy for sustained power output
                </Text>
              </View>
            </View>

            <View className="flex-row items-start">
              <View className="bg-green-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="refresh" size={16} color="#10B981" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Enhances Fat Oxidation
                </Text>
                <Text className="text-gray-600 text-sm">
                  Optimal carb intake improves metabolic flexibility
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Absorption Facts */}
        <View className="bg-gray-50 rounded-xl p-6 mb-8">
          <View className="flex-row items-center mb-4">
            <Ionicons name="medical" size={20} color="#6B7280" />
            <Text className="text-base font-bold text-gray-900 ml-2">
              Absorption Kinetics
            </Text>
          </View>
          <View className="space-y-2">
            <Text className="text-gray-700 text-sm">
              • <Text className="font-semibold">SGLT1 transporters</Text> limit glucose uptake to ~60g/hour
            </Text>
            <Text className="text-gray-700 text-sm">
              • <Text className="font-semibold">Fructose uses GLUT5</Text> allowing additional 30g/hour
            </Text>
            <Text className="text-gray-700 text-sm">
              • <Text className="font-semibold">2:1 glucose:fructose</Text> ratio optimizes absorption
            </Text>
          </View>
        </View>

        {/* CTA Button */}
        <Pressable
          onPress={() => navigation.navigate('FuelCalculator' as never)}
          className="bg-blue-500 py-5 rounded-2xl shadow-lg"
        >
          <View className="flex-row items-center justify-center">
            <Ionicons name="calculator" size={24} color="white" />
            <Text className="text-white text-lg font-bold ml-2">
              Calculate My Personalized Plan
            </Text>
          </View>
        </Pressable>

        {/* Scientific Disclaimer */}
        <Text className="text-gray-500 text-sm text-center mt-6 leading-relaxed">
          Based on ACSM and IOC position statements on exercise nutrition. Individual tolerance may vary - always practice your fueling strategy during training.
        </Text>
      </View>
    </ScrollView>
  );
}