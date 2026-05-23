import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";
import { Role } from "../configs/types";

type LogProps = {
  roundNumber: number;
  guess: number;
  role: Role;
};

const GuessLogItem = ({ roundNumber, guess, role }: LogProps) => {
  return (
    <View style={styles.listItem}>
      <Text style={styles.itemText}>#{roundNumber}</Text>
      <Text style={styles.itemText}>
        {role === "giver" ? `Opponent's Guess: ` : `User's Guess: `}
        {guess}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  listItem: {
    borderColor: COLORS.primary800,
    borderWidth: 1,
    borderRadius: 40,
    padding: 12,
    marginVertical: 8,
    backgroundColor: COLORS.accent500,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    elevation: 4,
    // ios
    shadowColor: "black",
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },

  itemText: {
    fontFamily: "open-sans",
  },
});

export default GuessLogItem;
