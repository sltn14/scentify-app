import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PerfumeListScreen from "../screens/PerfumeListScreen";

import colors from "../theme/colors";

const Stack = createNativeStackNavigator();

export default function CatalogStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: colors.background },
                headerTintColor: colors.textPrimary,
                contentStyle: { backgroundColor: colors.background },
            }}
        >

            <Stack.Screen 
                name="PerfumeList"
                component={PerfumeListScreen}
                options={{ title: "Catalog" }}
            />

        </Stack.Navigator>
    );
}
