import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SpaceshipsListScreen } from "@/screens/SpaceshipsListScreen";
import { SpaceshipDetailScreen } from "@/screens/SpaceshipDetailScreen";
import type { Spaceship } from "@/types/Spaceship";

export type RootStackParamList = {
  List: undefined;
  Detail: { spaceship: Spaceship };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="List" component={SpaceshipsListScreen} options={{ title: "Naves" }} />
        <Stack.Screen name="Detail" component={SpaceshipDetailScreen} options={{ title: "Detalle" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
