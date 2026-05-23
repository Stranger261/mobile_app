import { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from "react-native";
import { getButtonVariantStyle } from "../../utils/getButtonVariantStyle";
import { ButtonVariant } from "../../../configs/variants";
import { buttonStyles } from "../../../features/TodoList/styles/CustomButton.style";

interface ButtonProps {
  title?: string;
  icon?: ReactNode;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  propStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  iconOnly?: boolean;
  iconPlace?: "left" | "right";
  onPress: () => void;
}

export const CustomButton = ({
  onPress,
  title,
  propStyle,
  disabled = false,
  loading = false,
  textStyle,
  icon,
  variant,
  loadingText,
  iconOnly,
  iconPlace = "left",
}: ButtonProps) => {
  const variantStyle = getButtonVariantStyle(variant);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        buttonStyles.base,
        variantStyle.container,
        propStyle,
        pressed &&
          !disabled && {
            opacity: variant === "ghost" ? 0.5 : 0.7,
          },
        disabled && buttonStyles.disabled,
      ]}
    >
      {loading ? (
        <>
          <ActivityIndicator color={variantStyle.loaderColor} size={14} />
          <Text style={[variantStyle.text, textStyle]}>
            {loadingText || "Loading..."}
          </Text>
        </>
      ) : (
        <>
          {icon && iconPlace === "left" && icon}
          {!iconOnly && (
            <Text style={[variantStyle.text, textStyle]}>{title}</Text>
          )}
          {icon && iconPlace === "right" && icon}
        </>
      )}
    </Pressable>
  );
};
