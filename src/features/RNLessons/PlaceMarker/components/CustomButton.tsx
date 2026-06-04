import React from "react";
import { StyleSheet, Pressable, Text } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

type ButtonType = {
  title: string;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  size: number;
  color: string;
  onPress?: () => void;
};

const CustomButton = ({ title, icon, size, color, onPress }: ButtonType) => {
  return (
    <Pressable style={styles.btn} onPress={onPress}>
      <Text style={styles.btnText}>
        {icon && <Ionicons name={icon} color={color} size={size} />} {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    borderWidth: 1,
    borderColor: "#92bedd",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  btnText: {
    color: "#92bedd",
    fontSize: 16,
    textAlign: "center",
  },
});

export default CustomButton;
