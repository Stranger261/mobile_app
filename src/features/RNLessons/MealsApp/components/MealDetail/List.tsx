import { StyleSheet, Text, View } from "react-native";

type ListType = {
  data: string[];
};

const List = ({ data }: ListType) => {
  return data.map((d: string) => (
    <View key={d} style={styles.listItem}>
      <Text style={styles.itemText}>{d}</Text>
    </View>
  ));
};

const styles = StyleSheet.create({
  listItem: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginVertical: 4,
    marginHorizontal: 12,
    backgroundColor: "#e2b497",
  },
  itemText: {
    color: "#351401",
    textAlign: "center",
  },
});

export default List;
