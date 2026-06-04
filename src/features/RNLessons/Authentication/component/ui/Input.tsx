import { TextInput } from "react-native";

interface InputProp {
  placeholder: string;
  value: string;
  onChangeHandler: (text: string) => void;
}

const Input = ({ placeholder, value, onChangeHandler }: InputProp) => {
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeHandler}
    />
  );
};

export default Input;
