import { TextStyle, ViewStyle } from "react-native";
import { ButtonVariant } from "../../configs/variants";

type ButtonVariantStyle = {
  container: ViewStyle;
  text: TextStyle;
  loaderColor: string;
  fixer?: string;
};

export const getButtonVariantStyle = (
  variant: ButtonVariant = "primary",
): ButtonVariantStyle => {
  switch (variant) {
    case "secondary":
      return {
        container: { backgroundColor: "#E0E0E0" },
        text: { color: "#000" },
        loaderColor: "#000",
      };
    case "danger":
      return {
        container: { backgroundColor: "#D32F2F" },
        text: { color: "#FFF" },
        loaderColor: "#FFF",
      };
    case "ghost":
      return {
        container: { backgroundColor: "transparent" },
        text: { color: "#2196F3" },
        loaderColor: "#2196F3",
      };

    default:
      return {
        container: { backgroundColor: "#2196F3" },
        text: { color: "#FFF" },
        loaderColor: "#FFF",
      };
  }
};
