import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import PokedexNavigator from './PokedexNavigator';
import TrainerNavigator from './TrainerNavigator';
import { COLORS } from '../shared/constants/colors';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textSecondary,
          tabBarIcon: ({ color, size }) => {
            const iconName = route.name === 'PokedexTab' ? 'list-circle' : 'person-circle';
            return <Ionicons name={iconName as any} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="PokedexTab"
          component={PokedexNavigator}
          options={{ title: 'Pokédex' }}
        />
        <Tab.Screen
          name="TrainerTab"
          component={TrainerNavigator}
          options={{ title: 'Entrenador' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
