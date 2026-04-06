import "./global.css";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { AppProvider, useApp } from "./src/context/AppContext";
import RegisterUserScreen from "./src/screens/RegisterUserScreen";
import RegisterProductScreen from "./src/screens/RegisterProductScreen";
import InventoryScreen from "./src/screens/InventoryScreen";
import TransactionsScreen from "./src/screens/TransactionsScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { User, PackagePlus, LayoutDashboard, History, UserCircle } from "lucide-react-native";

const Tab = createBottomTabNavigator();

const MainNavigator = () => {
  const { currentUser } = useApp();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#f8fafc',
          borderBottomWidth: 1,
          borderBottomColor: '#f1f5f9',
          height: 100,
        },
        headerTitleStyle: {
          color: '#0f172a',
          fontSize: 24,
          fontWeight: 'bold',
        },
        headerTitle: currentUser ? `Hello, ${currentUser.fullName.split(' ')[0]}` : 'Ellatech Inventory',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#f1f5f9',
          height: 90,
          paddingBottom: 30,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#4f46e5',
        tabBarInactiveTintColor: '#64748b',
      }}
    >
      {!currentUser ? (
        <Tab.Screen
          name="User"
          component={RegisterUserScreen}
          options={{
            tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
            tabBarLabel: "Register",
            headerTitle: "Welcome",
          }}
        />
      ) : (
        <>
          <Tab.Screen
            name="Inventory"
            component={InventoryScreen}
            options={{
              tabBarIcon: ({ color, size }) => <LayoutDashboard size={size} color={color} />,
              tabBarLabel: "Browse",
            }}
          />
          <Tab.Screen
            name="Products"
            component={RegisterProductScreen}
            options={{
              tabBarIcon: ({ color, size }) => <PackagePlus size={size} color={color} />,
              tabBarLabel: "Add Item",
            }}
          />
          <Tab.Screen
            name="History"
            component={TransactionsScreen}
            options={{
              tabBarIcon: ({ color, size }) => <History size={size} color={color} />,
              tabBarLabel: "Activity",
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              tabBarIcon: ({ color, size }) => <UserCircle size={size} color={color} />,
              tabBarLabel: "Account",
            }}
          />
        </>
      )}
    </Tab.Navigator>
  );
};

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <MainNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}
