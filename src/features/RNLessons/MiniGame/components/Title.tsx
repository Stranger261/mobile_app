import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

type TitleProps = {
  title: string;
  titleStyle?: StyleProp<TextStyle>;
};

export const Title = ({ title, titleStyle }: TitleProps) => {
  return <Text style={[styles.title, titleStyle]}>{title}</Text>;
};

const styles = StyleSheet.create({
  title: {
    fontFamily: "open-sans-bold",
    fontSize: 18,
    color: "#fff",
  },
});
