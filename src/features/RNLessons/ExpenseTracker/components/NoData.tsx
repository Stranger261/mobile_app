import { StyleSheet, Text, View } from "react-native";

type NoDataType = {
  description: string;
};

const NoData = ({ description }: NoDataType) => {
  return (
    <View style={styles.rootContainer}>
      <Text style={styles.text}>{description}</Text>
    </View>
  );
};

export default NoData;
const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
});
