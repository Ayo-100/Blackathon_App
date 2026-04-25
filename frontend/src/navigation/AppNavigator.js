import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LandingScreen     from '../screens/LandingScreen';
import OnboardScreen     from '../screens/OnboardScreen';
import WelcomeScreen     from '../screens/WelcomeScreen';
import EventsScreen      from '../screens/EventsScreen';
import EventDetailScreen from '../screens/EventDetailScreen';
import OnlineModeScreen  from '../screens/OnlineModeScreen';
import PostEventScreen   from '../screens/PostEventScreen';
import GardenScreen      from '../screens/GardenScreen';
import ProfileScreen     from '../screens/ProfileScreen';

import { colors, font } from '../data/theme';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Events stack
function EventsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EventsList"  component={EventsScreen} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} />
      <Stack.Screen name="OnlineMode"  component={OnlineModeScreen} />
      <Stack.Screen name="PostEvent"   component={PostEventScreen} />
    </Stack.Navigator>
  );
}

// Dark tab bar — home screen
function DarkTabIcon({ focused, symbol }) {
  return (
    <Text style={{ fontSize: 18, color: focused ? colors.lime : 'rgba(255,255,255,0.3)' }}>
      {symbol}
    </Text>
  );
}

// Light tab bar — garden/profile/events screens
function LightTabIcon({ focused, symbol }) {
  return (
    <Text style={{ fontSize: 18, color: focused ? '#3D7A1F' : colors.muted }}>
      {symbol}
    </Text>
  );
}

const DARK_TAB_STYLE = {
  backgroundColor: colors.bg,
  borderTopWidth: 0.5,
  borderTopColor: 'rgba(255,255,255,0.08)',
  height: 72,
  paddingBottom: 8,
};

const LIGHT_TAB_STYLE = {
  backgroundColor: colors.light,
  borderTopWidth: 1.5,
  borderTopColor: colors.light3,
  height: 72,
  paddingBottom: 8,
};

// Main tab navigator — shown after onboarding
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarLabelStyle: { fontSize: 9, fontWeight: font.bold, letterSpacing: 0.5 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={LandingScreen}
        options={{
          tabBarIcon: ({ focused }) => <DarkTabIcon focused={focused} symbol="●" />,
          tabBarActiveTintColor:   colors.lime,
          tabBarInactiveTintColor: 'rgba(255,255,255,0.3)',
          tabBarStyle: DARK_TAB_STYLE,
        }}
      />
      <Tab.Screen
        name="Events"
        component={EventsStack}
        options={{
          tabBarIcon: ({ focused }) => <LightTabIcon focused={focused} symbol="◈" />,
          tabBarActiveTintColor:   '#3D7A1F',
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: LIGHT_TAB_STYLE,
        }}
      />
      <Tab.Screen
        name="Garden"
        component={GardenScreen}
        options={{
          tabBarIcon: ({ focused }) => <LightTabIcon focused={focused} symbol="✿" />,
          tabBarActiveTintColor:   '#3D7A1F',
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: LIGHT_TAB_STYLE,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => <LightTabIcon focused={focused} symbol="◎" />,
          tabBarActiveTintColor:   '#3D7A1F',
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: LIGHT_TAB_STYLE,
        }}
      />
    </Tab.Navigator>
  );
}

// Root stack
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Onboard"  component={OnboardScreen} />
        <Stack.Screen name="Welcome"  component={WelcomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
