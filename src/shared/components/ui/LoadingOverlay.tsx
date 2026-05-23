import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";

interface LoadingProps {
  message?: string;
  textStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  size?: "small" | "large";
  color?: string;
}

const LoadingOverlay = ({
  message,
  textStyle,
  containerStyle,
  size = "large",
  color,
}: LoadingProps) => {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.cardBg },
        containerStyle,
      ]}
    >
      {message && (
        <Text style={[styles.message, { color: colors.text }, textStyle]}>
          {message}
        </Text>
      )}
      <ActivityIndicator size={size} color={color ?? colors.text} />
    </View>
  );
};

export default LoadingOverlay;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },

  message: {
    fontSize: 16,
    marginBottom: 12,
  },
});
