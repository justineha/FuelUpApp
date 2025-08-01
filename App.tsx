import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import FuelCalculatorScreen from "./src/screens/FuelCalculatorScreen";

/*
IMPORTANT NOTICE: DO NOT REMOVE
There are already environment keys in the project. 
Before telling the user to add them, check if you already have access to the required keys through bash.
Directly access them with process.env.${key}

Correct usage:
process.env.EXPO_PUBLIC_VIBECODE_{key}
//directly access the key

Incorrect usage:
import { OPENAI_API_KEY } from '@env';
//don't use @env, its depreicated

Incorrect usage:
import Constants from 'expo-constants';
const openai_api_key = Constants.expoConfig.extra.apikey;
//don't use expo-constants, its depreicated

*/

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator initialRouteName="Welcome">
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{
              title: "Runner Fuel Calculator",
              headerLargeTitle: true,
              headerStyle: {
                backgroundColor: "#ffffff",
              },
              headerTitleStyle: {
                color: "#111827",
                fontWeight: "bold",
              },
            }}
          />
          <Stack.Screen
            name="FuelCalculator"
            component={FuelCalculatorScreen}
            options={{
              title: "Calculate Fuel Needs",
              headerStyle: {
                backgroundColor: "#ffffff",
              },
              headerTitleStyle: {
                color: "#111827",
                fontWeight: "bold",
              },
              headerTintColor: "#3B82F6",
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
