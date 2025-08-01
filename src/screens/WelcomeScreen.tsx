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
            Know exactly what to eat during your long runs
          </Text>
        </View>

        {/* Problem/Solution */}
        <View className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-100">
          <Text className="text-lg font-semibold text-gray-900 mb-3 text-center">
            Ever hit the wall during a run? 🥵
          </Text>
          <Text className="text-gray-700 text-center leading-relaxed mb-4">
            Most runners either under-fuel and crash, or over-fuel and feel sluggish. Get your personalized fuel plan based on what you actually have at home.
          </Text>
          <View className="bg-white rounded-lg p-4">
            <Text className="text-center text-sm text-gray-600">
              💡 Input your available fuel → Get exact quantities → Fuel like a pro
            </Text>
          </View>
        </View>

        {/* Quick Benefits */}
        <View className="mb-10">
          <Text className="text-xl font-bold text-gray-900 mb-6 text-center">
            Why Runners Love FuelUp
          </Text>
          
          <View className="space-y-4">
            <View className="flex-row items-start">
              <View className="bg-green-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="checkmark" size={16} color="#10B981" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Uses What You Have
                </Text>
                <Text className="text-gray-600">
                  Add your gels, snacks, or fruits - get a plan that fits your pantry
                </Text>
              </View>
            </View>

            <View className="flex-row items-start">
              <View className="bg-blue-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="trending-up" size={16} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Finish Strong
                </Text>
                <Text className="text-gray-600">
                  Maintain energy and avoid the dreaded fade in your final miles
                </Text>
              </View>
            </View>

            <View className="flex-row items-start">
              <View className="bg-purple-100 rounded-full p-2 mr-4 mt-1">
                <Ionicons name="timer" size={16} color="#8B5CF6" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-1">
                  Quick & Easy
                </Text>
                <Text className="text-gray-600">
                  30 seconds to get your plan - no complex calculations needed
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
              Calculate My Personalized Plan
            </Text>
          </View>
        </Pressable>

        {/* Simple Disclaimer */}
        <Text className="text-gray-500 text-sm text-center mt-6 leading-relaxed">
          Practice your fueling strategy during training runs. Individual needs may vary.
        </Text>
      </View>
    </ScrollView>
  );
}