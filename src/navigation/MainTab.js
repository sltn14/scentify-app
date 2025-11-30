import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View, Platform } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import CatalogStack from "./CatalogStack";
import ProfileScreen from "../screens/ProfileScreen";
import WishlistScreen from "../screens/WishlistScreen";
import colors from "../theme/colors";

const Tab = createBottomTabNavigator();

function TabLabel({ focused, label }) {
    return (
        <View style={{ alignItems: "center" }}>
        <Text style={{ color: focused ? colors.primary : colors.textSecondary, fontSize: 12 }}>
            {label}
        </Text>
        </View>
    );
}

export default function MainTab() {
    return (
        <Tab.Navigator
        screenOptions={{
            headerShown: false,
            tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: "transparent",
            height: Platform.OS === "android" ? 72 : 80,
            paddingBottom: Platform.OS === "android" ? 12 : 20,
            },
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textSecondary,
            tabBarShowLabel: true,
        }}
        >
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color, size, focused }) => <MaterialIcons name="home" size={24} color={focused ? colors.primary : color} />, tabBarLabel: ({ focused }) => <TabLabel focused={focused} label="Home" /> }} />
        <Tab.Screen name="Catalog" component={CatalogStack} options={{ tabBarIcon: ({ color, focused }) => <MaterialIcons name="apps" size={24} color={focused ? colors.primary : color} />, tabBarLabel: ({ focused }) => <TabLabel focused={focused} label="Catalog" /> }} />
        <Tab.Screen name="Wishlist" component={WishlistScreen} options={{ tabBarIcon: ({ color, focused }) => <MaterialIcons name="favorite" size={24} color={focused ? colors.primary : color} />, tabBarLabel: ({ focused }) => <TabLabel focused={focused} label="Wishlist" /> }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color, focused }) => <MaterialIcons name="person" size={24} color={focused ? colors.primary : color} />, tabBarLabel: ({ focused }) => <TabLabel focused={focused} label="Profile" /> }} />
        </Tab.Navigator>
    );
}
