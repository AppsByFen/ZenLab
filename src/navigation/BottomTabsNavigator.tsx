import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { HugeiconsIcon } from '@hugeicons/react-native';
import {
  HeartAddIcon,
  MusicNote01Icon,
  SlidersHorizontalIcon,
  Timer01Icon,
} from '@hugeicons/core-free-icons';
import SoundsScreen from '../screens/SoundsScreen';
import CustomScreen from '../screens/CustomScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import TimerScreen from '../screens/TimerScreen';

export type BottomTabsParamList = {
  Sounds: undefined;
  Custom: undefined;
  Favorites: undefined;
  Timer: undefined;
};

const Tab = createBottomTabNavigator<BottomTabsParamList>();

type TabBarIconParams = {
  focused: boolean;
  color: string;
  size: number;
};

function makeHugeIcon(icon: any) {
  return ({ color, size }: TabBarIconParams) => (
    <HugeiconsIcon icon={icon} size={size ?? 24} color={color} strokeWidth={1.75} />
  );
}

const navigatorScreenOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarActiveTintColor: '#2563eb',
  tabBarInactiveTintColor: '#64748b',
};

const soundsOptions: BottomTabNavigationOptions = {
  tabBarLabel: 'Sounds',
  tabBarIcon: makeHugeIcon(MusicNote01Icon),
};

const customOptions: BottomTabNavigationOptions = {
  tabBarLabel: 'Custom',
  tabBarIcon: makeHugeIcon(SlidersHorizontalIcon),
};

const favoritesOptions: BottomTabNavigationOptions = {
  tabBarLabel: 'Favorites',
  tabBarIcon: makeHugeIcon(HeartAddIcon),
};

const timerOptions: BottomTabNavigationOptions = {
  tabBarLabel: 'Timer',
  tabBarIcon: makeHugeIcon(Timer01Icon),
};

export default function BottomTabsNavigator() {
  return (
    <Tab.Navigator screenOptions={navigatorScreenOptions}>
      <Tab.Screen
        name="Sounds"
        component={SoundsScreen}
        options={soundsOptions}
      />
      <Tab.Screen
        name="Custom"
        component={CustomScreen}
        options={customOptions}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={favoritesOptions}
      />
      <Tab.Screen
        name="Timer"
        component={TimerScreen}
        options={timerOptions}
      />
    </Tab.Navigator>
  );
}

