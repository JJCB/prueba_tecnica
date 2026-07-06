import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TrainerFormScreen, TrainerSummaryScreen } from '../features/trainer';
import { TrainerScreens, TrainerStackParamList } from './types';

const Stack = createNativeStackNavigator<TrainerStackParamList>();

const TrainerNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName={TrainerScreens.TrainerForm}>
      <Stack.Screen
        name={TrainerScreens.TrainerForm} 
        component={TrainerFormScreen}
        options={{ title: 'Carnet de Entrenador' }}
      />
      <Stack.Screen
        name={TrainerScreens.TrainerSummary}
        component={TrainerSummaryScreen}
        options={{ title: 'Resumen', headerBackVisible: false }}
      />
    </Stack.Navigator>
  );
};

export default TrainerNavigator;
