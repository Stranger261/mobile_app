import { FlatList, StyleSheet, Text, View } from "react-native";
import { ExpensesType } from "../../configs/types";
import ExpenseOutput from "./ExpenseOutput";

type ExpenseList = {
  expenses: ExpensesType[];
  onPress: (id: string) => void;
  longPressHandler: (id: string) => void;
};

const ExpenseList = ({ expenses, onPress, longPressHandler }: ExpenseList) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={(itemData) => (
          <ExpenseOutput
            {...itemData.item}
            longPressHandler={longPressHandler}
            onPress={onPress}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ExpenseList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    color: "#fff",
  },
});
