import { Pressable } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@react-native-vector-icons/ionicons";

import AllPlaces from "../screens/AllPlaces";
import AddPlace from "../screens/AddPlace";
import { RootStackNavigation, RootStackParamList } from "../configs/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNav = () => {
  const navigation = useNavigation<RootStackNavigation>();

  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: "#06062e" },
        headerStyle: { backgroundColor: "#39bbd5" },
      }}
    >
      <Stack.Screen
        name="AllPlaces"
        component={AllPlaces}
        options={{
          title: "All Places",
          headerRight: ({ tintColor }) => (
            <Pressable onPress={() => navigation.navigate("AddPlace")}>
              <Ionicons name="add" size={24} color={tintColor} />
            </Pressable>
          ),
        }}
      />
      <Stack.Screen
        name="AddPlace"
        component={AddPlace}
        options={{ title: "Add Place" }}
      />
    </Stack.Navigator>
  );
};

export default StackNav;
