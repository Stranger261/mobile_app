import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import { todoListStyle } from "../styles/TodoList.style";

export const EmptyState = () => {
  return (
    <View style={todoListStyle.empty}>
      <Ionicons name="checkbox-outline" size={48} color="#aaa" />
      <Text style={todoListStyle.emptyTitle}>No list found.</Text>
      <Text style={todoListStyle.emptySub}>Tap + to add your first todo.</Text>
    </View>
  );
};

export default EmptyState;
