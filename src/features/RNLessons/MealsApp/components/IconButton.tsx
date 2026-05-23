import { Pressable, StyleProp, StyleSheet, ViewStyle } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import React from "react";

type IconButtonType = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  color?: string;
  onPress: () => void;
};

const IconButton = ({ icon, color, onPress }: IconButtonType) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Ionicons name={icon} size={24} color={color} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.5,
  },
});

export default IconButton;
