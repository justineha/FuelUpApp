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
        <View className="items-center mb-12">
          <View className="bg-blue-100 rounded-full p-6 mb-6">
            <Ionicons name="flash" size={48} color="#3B82F6" />
          </View>
          <Text className="text-4xl font-bold text-gray-900 text-center mb-4">
            FuelUp
          </Text>
          <Text className="text-xl text-gray-600 text-center leading-relaxed">
            Ever wonder if you're fueling enough for your long runs?
          </Text>
        </View>

        {/* Question Card */}
        <View className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-100">
          <Text className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Do you actually know how much you need to fuel on your runs?
          </Text>
          <Text className="text-gray-700 text-center leading-relaxed">
            Most runners either under-fuel and hit the wall, or over-fuel and feel sluggish. Get the science-backed answer for your exact distance and pace.
          </Text>
        </View>

        {/* Pre-Run Meal Guidance */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-gray-900 mb-6 text-center">
            Pre-Run Meal Timing & Foods
          </Text>
          
          <View className="space-y-4">
            <View className="bg-orange-50 rounded-xl p-4 border border-orange-200">
              <View className="flex-row items-start">
                <View className="bg-orange-100 rounded-full p-2 mr-3 mt-1">
                  <Ionicons name="time" size={16} color="#EA580C" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-orange-900 mb-2">
                    3-4 Hours Before: Large Meal
                  </Text>
                  <Text className="text-orange-800 text-sm mb-2">
                    Perfect for long runs or races. Your body has time to digest fully.
                  </Text>
                  <Text className="text-orange-700 text-xs">
                    • Oatmeal with banana and honey • Whole grain toast with peanut butter • Pasta with lean protein
                  </Text>
                </View>
              </View>
            </View>

            <View className="bg-amber-50 rounded-xl p-4 border border-amber-200">
              <View className="flex-row items-start">
                <View className="bg-amber-100 rounded-full p-2 mr-3 mt-1">
                  <Ionicons name="restaurant" size={16} color="#D97706" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-amber-900 mb-2">
                    1-2 Hours Before: Light Meal
                  </Text>
                  <Text className="text-amber-800 text-sm mb-2">
                    High-carb, low-fiber foods that digest easily.
                  </Text>
                  <Text className="text-amber-700 text-xs">
                    • Bagel with jam • Banana with small amount of nut butter • Sports drink with crackers
                  </Text>
                </View>
              </View>
            </View>

            <View className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
              <View className="flex-row items-start">
                <View className="bg-yellow-100 rounded-full p-2 mr-3 mt-1">
                  <Ionicons name="flash" size={16} color="#CA8A04" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-yellow-900 mb-2">
                    30-60 Minutes Before: Quick Fuel
                  </Text>
                  <Text className="text-yellow-800 text-sm mb-2">
                    Fast-digesting carbs for immediate energy.
                  </Text>
                  <Text className="text-yellow-700 text-xs">
                    • Energy gel • Dates • Small banana • Sports drink
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Benefits */}
        <View className="mb-10">
          <Text className="text-xl font-bold text-gray-900 mb-6 text-center">
            Why Proper Fueling Matters
          </Text>
          
          <View className="space-y-4">
            <View className="flex-row items-start">
              <View className="bg-green-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="checkmark" size={16} color="#10B981" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Maintain Energy Levels
                </Text>
                <Text className="text-gray-600">
                  Keep your energy steady and strong throughout your entire run
                </Text>
              </View>
            </View>

            <View className="flex-row items-start">
              <View className="bg-blue-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="trending-up" size={16} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Improve Performance
                </Text>
                <Text className="text-gray-600">
                  Proper fueling can be the difference between a PR and a struggle
                </Text>
              </View>
            </View>

            <View className="flex-row items-start">
              <View className="bg-purple-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="heart" size={16} color="#8B5CF6" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Faster Recovery
                </Text>
                <Text className="text-gray-600">
                  Strategic fueling helps your body recover quicker for your next training session
                </Text>
              </View>
            </View>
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
              Calculate My Fuel Needs
            </Text>
          </View>
        </Pressable>

        {/* Disclaimer */}
        <Text className="text-gray-500 text-sm text-center mt-6 leading-relaxed">
          Get personalized recommendations based on your distance, intensity, and body weight using sports nutrition science.
        </Text>
      </View>
    </ScrollView>
  );
}