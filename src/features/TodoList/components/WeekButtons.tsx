import { Pressable, StyleSheet, Text, useWindowDimensions } from "react-native";
import { getButtonSize } from "../../../shared/utils/getButtonSize";
import { Repeated } from "../configs/types";

type Day = {
  day: Repeated;
  onPress: (day: Repeated) => void;
};

const WeekButtons = ({ day, onPress }: Day) => {
  const { width } = useWindowDimensions();

  const buttonSize = getButtonSize(width);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { width: buttonSize, height: buttonSize },
        pressed && styles.pressed,
      ]}
      onPress={() => onPress(day)}
    >
      <Text style={[styles.text, { fontSize: buttonSize * 0.4 }]}>
        {day.charAt(0).toUpperCase()}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 999,
    backgroundColor: "gray",
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    fontWeight: "500",
    fontSize: 8,
  },

  pressed: {
    opacity: 0.7,
  },
});

export default WeekButtons;
