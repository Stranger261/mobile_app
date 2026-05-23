import { Pressable, StyleSheet, Text, View } from "react-native";
import { ExpensesType } from "../../configs/types";
import { GlobalStyles } from "../../configs/constants/styles";

type ExpenseOutputProps = ExpensesType & {
  onPress: (id: number) => void;
  longPressHandler: (id: number) => void;
};

const ExpenseOutput = ({
  id,
  description,
  amount,
  date,

  onPress,
  longPressHandler,
}: ExpenseOutputProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={() => onPress(id)}
      onLongPress={() => longPressHandler(id)}
    >
      <View style={styles.details}>
        <View>
          <Text style={styles.description}>{description}</Text>
        </View>
        <View>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>
      <View style={styles.amountContainer}>
        <Text style={styles.amountText}>₱{Number(amount).toFixed(2)}</Text>
      </View>
    </Pressable>
  );
};

export default ExpenseOutput;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.primary500,
    marginVertical: 8,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 8,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { height: 2, width: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  details: {
    padding: 4,
    gap: 4,
  },
  description: {
    color: GlobalStyles.colors.primary50,
    fontWeight: "bold",
    fontSize: 16,
  },
  date: {
    color: GlobalStyles.colors.primary100,
  },
  amountContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    height: "100%",
  },
  amountText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: GlobalStyles.colors.primary400,
  },

  pressed: {
    opacity: 0.75,
  },
});
