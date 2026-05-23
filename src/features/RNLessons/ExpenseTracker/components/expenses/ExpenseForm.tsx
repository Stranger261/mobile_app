import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { GlobalStyles } from "../../configs/constants/styles";
import { formatDisplayDate } from "../../utils/dateFormatter";

type Props = {
  description: string;
  amount: string;
  date: string;
  onDescriptionChange: (text: string) => void;
  onAmountChange: (text: string) => void;
  onDatePress: () => void;
};

const ExpenseForm = ({
  description,
  amount,
  date,
  onDescriptionChange,
  onAmountChange,
  onDatePress,
}: Props) => {
  return (
    <View style={styles.container}>
      {/* Description */}
      <View style={styles.group}>
        <View style={styles.labelRow}>
          <Ionicons
            name="create-outline"
            size={16}
            color={GlobalStyles.colors.accent500}
          />
          <Text style={styles.label}>Description</Text>
        </View>
        <TextInput
          value={description}
          onChangeText={onDescriptionChange}
          style={styles.input}
          placeholder="e.g. Groceries, Grab ride…"
          placeholderTextColor="#ccc"
          multiline
        />
      </View>

      {/* Amount */}
      <View style={styles.group}>
        <View style={styles.labelRow}>
          <Ionicons
            name="cash-outline"
            size={16}
            color={GlobalStyles.colors.accent500}
          />
          <Text style={styles.label}>Amount</Text>
        </View>
        <View style={styles.amountRow}>
          <Text style={styles.pesoSign}>₱</Text>
          <TextInput
            value={amount}
            onChangeText={onAmountChange}
            style={[styles.input, styles.amountInput]}
            placeholder="0.00"
            placeholderTextColor="#ccc"
            keyboardType="decimal-pad"
          />
        </View>
      </View>

      {/* Date */}
      <View style={styles.group}>
        <View style={styles.labelRow}>
          <Ionicons
            name="calendar-outline"
            size={16}
            color={GlobalStyles.colors.accent500}
          />
          <Text style={styles.label}>Date</Text>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.dateBtn,
            pressed && styles.dateBtnPressed,
          ]}
          onPress={onDatePress}
          android_ripple={{ color: "rgba(255,255,255,0.05)" }}
        >
          <View style={{ flex: 1 }}>
            {date ? (
              <>
                <Text style={styles.dateMain}>{formatDisplayDate(date)}</Text>
                <Text style={styles.dateSub}>{date}</Text>
              </>
            ) : (
              <Text style={styles.datePlaceholder}>Tap to select a date</Text>
            )}
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={GlobalStyles.colors.accent500}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default ExpenseForm;

const styles = StyleSheet.create({
  container: { gap: 20 },
  group: { gap: 8 },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginLeft: 2,
  },
  label: {
    color: GlobalStyles.colors.primary100,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: GlobalStyles.colors.primary700,
    color: "#fff",
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GlobalStyles.colors.primary500,
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GlobalStyles.colors.primary700,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GlobalStyles.colors.primary500,
    paddingLeft: 16,
  },
  pesoSign: {
    color: GlobalStyles.colors.accent500,
    fontSize: 20,
    fontWeight: "700",
    marginRight: 4,
  },
  amountInput: {
    flex: 1,
    backgroundColor: "transparent",
    borderWidth: 0,
    paddingLeft: 4,
  },
  dateBtn: {
    backgroundColor: GlobalStyles.colors.primary700,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: GlobalStyles.colors.primary500,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  dateBtnPressed: {
    backgroundColor: GlobalStyles.colors.primary500,
    borderColor: GlobalStyles.colors.accent500,
  },
  dateMain: { color: "#fff", fontSize: 15, fontWeight: "500" },
  dateSub: {
    color: "#ccc",
    fontSize: 12,
    marginTop: 2,
  },
  datePlaceholder: { color: "#ccc", fontSize: 15 },
});
