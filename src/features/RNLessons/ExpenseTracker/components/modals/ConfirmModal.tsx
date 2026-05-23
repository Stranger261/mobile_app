import Ionicons from "@react-native-vector-icons/ionicons";
import {
  StyleSheet,
  View,
  Modal,
  Pressable,
  Text,
  ViewStyle,
  StyleProp,
} from "react-native";
import { GlobalStyles } from "../../configs/constants/styles";

type Prop = {
  title?: string;
  visible: boolean;
  modalProp?: StyleProp<ViewStyle>;

  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmModal = ({
  title = "Are you sure do you want to delete this?",
  visible,
  modalProp,
  onConfirm,
  onCancel,
}: Prop) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel} />
      <View style={[styles.sheet, modalProp]}>
        <View style={styles.handle} />

        <View style={styles.titleRow}>
          <Text style={styles.title}>{title}</Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            style={(pressed) => [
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
            onPress={onConfirm}
          >
            <Ionicons name="checkmark" size={18} color="#fff" />
            <Text style={styles.confirmText}>Confirm</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmModal;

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
