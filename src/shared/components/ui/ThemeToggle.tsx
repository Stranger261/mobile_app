import { useEffect, useRef } from "react";
import { useTheme } from "../../../contexts/ThemeContext";
import { Animated, Pressable } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

const ThemeToggle = () => {
  const { scheme, toggleScheme } = useTheme();
  const isDark = scheme === "dark";

  const translateX = useRef(new Animated.Value(isDark ? 0 : 22)).current;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: isDark ? 0 : 22,
      useNativeDriver: true,
      bounciness: 8,
    }).start();
  }, [isDark]);

  return (
    <Pressable
      onPress={toggleScheme}
      style={{
        width: 50,
        height: 28,
        borderRadius: 14,
        backgroundColor: isDark ? "#374151" : "#E5E7EB",
        padding: 3,
        justifyContent: "center",
      }}
    >
      <Animated.View
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: isDark ? "#4F46E5" : "#ffffff",
          transform: [{ translateX }],
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 2,
        }}
      >
        <Ionicons
          name={isDark ? "moon" : "sunny"}
          size={12}
          color={isDark ? "#fff" : "#F59E0B"}
        />
      </Animated.View>
    </Pressable>
  );
};

export default ThemeToggle;
