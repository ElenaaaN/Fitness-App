import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import StepCounterScreen from './screens/StepCounterScreen';
import TimerScreen from './screens/TimerScreen';
import BMIScreen from './screens/BMIScreen';
import HistoryScreen from './screens/HistoryScreen';
import ExtrasScreen from './screens/ExtrasScreen';
import StartWorkout from './screens/StartWorkout';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="StepCounter" component={StepCounterScreen} />
        <Stack.Screen name="Timer" component={TimerScreen} />
        <Stack.Screen name="BMI" component={BMIScreen} />
        <Stack.Screen name="History" component={HistoryScreen} />
        <Stack.Screen name="Extras" component={ExtrasScreen} />
        <Stack.Screen name="StartWorkout" component={StartWorkout} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
