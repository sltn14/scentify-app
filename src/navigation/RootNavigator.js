import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTab from "./MainTab";
import PerfumeDetailScreen from "../screens/PerfumeDetailScreen";
import RecentlyViewedScreen from "../screens/RecentlyViewedScreen";
import AboutScreen from "../screens/AboutScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            {/* TAB UTAMA */}
            <Stack.Screen name="MainTab" component={MainTab} />

            {/* GLOBAL SCREENS YANG BISA DI-ACCESS DARI MANA SAJA */}
            <Stack.Screen name="PerfumeDetail" component={PerfumeDetailScreen} />
            <Stack.Screen name="RecentlyViewed" component={RecentlyViewedScreen} />
            <Stack.Screen name="About" component={AboutScreen} />

        </Stack.Navigator>
    );
}
