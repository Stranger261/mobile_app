import { StyleSheet, Text, View } from "react-native";
import { GlobalStyles } from "../configs/constants/styles";

type HeaderType = {
  title: string;
  totalAmount: number;
};

const Header = ({ title, totalAmount }: HeaderType) => {
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>{title}</Text>
      <Text style={styles.totalAmountText}>₱{totalAmount.toFixed(2)}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: GlobalStyles.colors.primary100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 6,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    marginVertical: 8,
  },
  titleText: {
    fontWeight: 400,
    color: GlobalStyles.colors.primary400,
  },
  totalAmountText: {
    fontWeight: "bold",
    fontSize: 18,
    color: GlobalStyles.colors.primary400,
  },
});
