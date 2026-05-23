import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type SubTitleType = { children: ReactNode };

const Subtitle = ({ children }: SubTitleType) => {
  return (
    <View>
      <Text style={styles.subTitle}>{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  subTitle: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
    color: "#e2b497",
    padding: 6,
    borderBottomColor: "#e2b497",
    borderBottomWidth: 2,
    marginHorizontal: 12,
    marginVertical: 4,
  },
});

export default Subtitle;
