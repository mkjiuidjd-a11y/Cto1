import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { lightTheme, darkTheme } from './src/theme/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Screens
import StudyMateScreen from './src/screens/StudyMateScreen';
import StudySpaceScreen from './src/screens/StudySpaceScreen';
import SocialScreen from './src/screens/SocialScreen';
import CommunityScreen from './src/screens/CommunityScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#6750A4',
        tabBarInactiveTintColor: '#79747E',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="StudyMate"
        component={StudyMateScreen}
        options={{
          title: 'Study Mate',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="brain" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="StudySpace"
        component={StudySpaceScreen}
        options={{
          title: 'Study Space',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-group" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Social"
        component={SocialScreen}
        options={{
          title: 'Social',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-heart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Community"
        component={CommunityScreen}
        options={{
          title: 'Community',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="earth" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isDarkTheme] = React.useState(false);

  const currentTheme = isDarkTheme ? darkTheme : lightTheme;
  const navigationTheme = isDarkTheme ? DarkTheme : DefaultTheme;

  return (
    <PaperProvider theme={currentTheme}>
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style={isDarkTheme ? 'light' : 'dark'} />
        <AppTabs />
      </NavigationContainer>
    </PaperProvider>
  );
}