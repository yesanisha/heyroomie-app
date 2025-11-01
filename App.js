import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Image, StyleSheet } from 'react-native';

// Import Screens
import ModeSelectionScreen from './src/screens/ModeSelectionScreen.js';
import HomeScreen from './src/screens/HomeScreen';
import MatchScreen from './src/screens/MatchScreen';
import ChatScreen from './src/screens/ChatScreen';
import FiltersScreen from './src/screens/FiltersScreen.js';
import FavoritesScreen from './src/screens/FavoritesScreen.js';
import MessagesScreen from './src/screens/MessagesScreen.js';
import PremiumScreen from './src/screens/PremiumScreen.js';

import { COLORS } from './src/constants/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// ✅ Custom Tab Bar Icon Component (no text label)
const TabIcon = ({ focused, label }) => {
  const icons = {
    Home: focused
      ? require('./src/assets/icons/home-filled.png')
      : require('./src/assets/icons/home-outline.png'),
    Favorites: focused
      ? require('./src/assets/icons/heart-filled.png')
      : require('./src/assets/icons/heart-outline.png'),
    Messages: focused
      ? require('./src/assets/icons/chat-filled.png')
      : require('./src/assets/icons/chat-outline.png'),
    Premium: focused
      ? require('./src/assets/icons/premium-filled.png')
      : require('./src/assets/icons/premium-outline.png'),
  };

  return (
    <View style={styles.tabIconContainer}>
      <Image
        source={icons[label]}
        style={[
          styles.tabIconImage,
          { tintColor: focused ? COLORS.primary : COLORS.gray },
        ]}
        resizeMode="contain"
      />
    </View>
  );
};

// ✅ Bottom Tabs Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false, // ✅ hides labels globally
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Home" />,
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Favorites" />,
        }}
      />
      <Tab.Screen
        name="MessagesTab"
        component={MessagesScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Messages" />,
        }}
      />
      <Tab.Screen
        name="PremiumTab"
        component={PremiumScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Premium" />,
        }}
      />
    </Tab.Navigator>
  );
}

// ✅ Main App Navigator
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ModeSelection"
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: ({ current, layouts }) => ({
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          }),
        }}
      >
        <Stack.Screen name="ModeSelection" component={ModeSelectionScreen} />
        <Stack.Screen name="Home" component={MainTabs} />
        <Stack.Screen name="Match" component={MatchScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Filters" component={FiltersScreen} />
        <Stack.Screen
          name="Premium"
          component={PremiumScreen}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// ✅ Styles
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
    elevation: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconImage: {
    width: 28,
    height: 28,
  },
});

export default App;
