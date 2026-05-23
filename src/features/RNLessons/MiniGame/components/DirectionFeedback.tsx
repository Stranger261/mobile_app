import { View, Text, StyleSheet } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Direction } from "../configs/types";

type Props = {
  direction: Direction;
};

const config = {
  higher: {
    icon: "arrow-up-circle",
    label: "Go Higher",
    color: "#4ade80",
  },
  lower: {
    icon: "arrow-down-circle",
    label: "Go Lower",
    color: "#f87171",
  },
};

const DirectionFeedback = ({ direction }: Props) => {
  if (!direction) return null;

  const { icon, label, color } = config[direction];

  return (
    <View style={[styles.container, { borderColor: color }]}>
      <Ionicons name={icon as any} size={22} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  label: {
    fontFamily: "open-sans-bold",
    fontSize: 16,
  },
});

export default DirectionFeedback;
