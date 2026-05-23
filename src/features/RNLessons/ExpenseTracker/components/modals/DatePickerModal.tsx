import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { GlobalStyles } from "../../configs/constants/styles";
import { formatDisplayDate } from "../../utils/dateFormatter";

type Props = {
  visible: boolean;
  tempDate: string;
  onDateChange: (date: string) => void;
  onConfirm: (date: string) => void; // ✅ date passed directly
  onCancel: () => void;
};

const toFormatted = (date: Date): string =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

const DatePickerModal = ({
  visible,
  tempDate,
  onDateChange,
  onConfirm,
  onCancel,
}: Props) => {
  const currentDate = tempDate ? new Date(tempDate) : new Date();

  if (Platform.OS === "android") {
    if (!visible) return null;

    const handleAndroid = (event: DateTimePickerEvent, date?: Date) => {
      if (event.type === "set" && date) {
        const formatted = toFormatted(date);
        onDateChange(formatted);
        onConfirm(formatted); // ✅ no stale state, pass directly
      } else {
        onCancel();
      }
    };

    return (
      <DateTimePicker
        value={currentDate}
        mode="date"
        display="default"
        onChange={handleAndroid}
      />
    );
  }

  const handleIOS = (event: DateTimePickerEvent, date?: Date) => {
    if (event.type === "set" && date) {
      onDateChange(toFormatted(date));
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel} />
      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.titleRow}>
          <Ionicons
            name="calendar-outline"
            size={20}
            color={GlobalStyles.colors.accent500}
          />
          <Text style={styles.title}>Select Date</Text>
        </View>

        <DateTimePicker
          value={currentDate}
          mode="date"
          display="inline"
          onChange={handleIOS}
          themeVariant="dark"
          accentColor={GlobalStyles.colors.accent500}
          style={styles.picker}
        />

        {tempDate ? (
          <View style={styles.selectedRow}>
            <Ionicons
              name="checkmark-circle"
              size={16}
              color={GlobalStyles.colors.accent500}
            />
            <Text style={styles.selectedText}>
              {formatDisplayDate(tempDate)}
            </Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.btn,
              styles.cancelBtn,
              pressed && styles.cancelPressed,
            ]}
            onPress={onCancel}
          >
            <Ionicons
              name="close"
              size={18}
              color={GlobalStyles.colors.primary100}
            />
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.btn,
              styles.confirmBtn,
              pressed && styles.confirmPressed,
            ]}
            onPress={() => onConfirm(tempDate)} // ✅ pass at press time
          >
            <Ionicons name="checkmark" size={18} color="#fff" />
            <Text style={styles.confirmText}>Confirm</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default DatePickerModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheet: {
    backgroundColor: GlobalStyles.colors.primary800,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: GlobalStyles.colors.primary500,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: GlobalStyles.colors.primary500,
    marginBottom: 20,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  picker: {
    width: "100%",
  },
  selectedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
  },
  selectedText: {
    color: GlobalStyles.colors.accent500,
    fontSize: 13,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
    width: "100%",
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  cancelBtn: {
    backgroundColor: GlobalStyles.colors.primary700,
    borderWidth: 1.5,
    borderColor: GlobalStyles.colors.primary500,
  },
  cancelPressed: {
    backgroundColor: GlobalStyles.colors.primary500,
  },
  cancelText: {
    color: GlobalStyles.colors.primary100,
    fontWeight: "600",
    fontSize: 15,
  },
  confirmBtn: {
    backgroundColor: GlobalStyles.colors.accent500,
  },
  confirmPressed: {
    opacity: 0.8,
  },
  confirmText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
