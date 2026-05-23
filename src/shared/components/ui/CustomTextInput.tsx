import { useState } from "react";
import { StyleProp, Text, TextInput, View, ViewStyle } from "react-native";

import { getInputVariantStyle } from "../../utils/getInputVariantStyle";
import { InputVariant } from "../../../configs/variants";
import { textInputStyle } from "../../../features/TodoList/styles/CustomTextInput.style";
import { useTheme } from "../../../contexts/ThemeContext";

type KeyboardPropType = "default" | "email-address" | "numeric" | "number-pad";

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  variant?: InputVariant;
  error?: string;
  disabled?: boolean;
  propStyle?: StyleProp<ViewStyle>;
  keyboardType?: KeyboardPropType;
  maxLength?: number;
}

const CustomTextInput = ({
  value,
  onChangeText,
  placeholder,
  label,
  variant = "outlined",
  error,
  disabled,
  propStyle,
  keyboardType = "default",
  maxLength,
}: InputProps) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const variantStyle = getInputVariantStyle(variant);

  const placeholderColor = disabled
    ? colors.disabledPlaceholder
    : error
      ? "#EF4444"
      : isFocused
        ? colors.placeholderFocused
        : colors.placeholder;

  const textColor = disabled ? colors.disabledText : colors.text;

  return (
    <View style={textInputStyle.wrapper}>
      {!!label && (
        <Text style={[textInputStyle.label, { color: colors.label }]}>
          {label}
        </Text>
      )}

      <View
        style={[
          textInputStyle.container,
          variantStyle.container,
          { backgroundColor: colors.inputBg, borderColor: colors.inputBorder },
          isFocused && textInputStyle.focused,
          !!error && textInputStyle.error,
          disabled && textInputStyle.disabled,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          editable={!disabled}
          style={[
            textInputStyle.input,
            variantStyle.input,
            propStyle,
            { color: textColor },
          ]}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor={placeholderColor}
          keyboardType={keyboardType}
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={maxLength}
        />
      </View>

      {!!error && <Text style={textInputStyle.errorText}>{error}</Text>}
    </View>
  );
};

export default CustomTextInput;
