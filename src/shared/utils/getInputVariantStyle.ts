import { TextStyle, ViewStyle } from "react-native";
import { InputVariant } from "../../configs/variants";

type InputVariantStyle = {
  container: ViewStyle;
  input: TextStyle;
};

export const getInputVariantStyle = (
  variant: InputVariant = "outlined",
): InputVariantStyle => {
  switch (variant) {
    case "filled": {
      return {
        container: {
          backgroundColor: "#F5F5F5",
          borderRadius: 6,
        },
        input: { color: " #000" },
      };
    }
    case "ghost": {
      return {
        container: {
          borderBottomWidth: 1,
          borderBottomColor: "#999",
        },
        input: { color: " #000" },
      };
    }

    default: {
      return {
        container: {
          borderWidth: 1,
          borderColor: "#CCC",
          borderRadius: 6,
        },
        input: {
          color: "#000",
        },
      };
    }
  }
};
