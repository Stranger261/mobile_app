import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";
import { CustomButton } from "../../../shared/components/ui/CustomButton";
import Ionicons from "@react-native-vector-icons/ionicons";

interface DropdownActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

const DropdownActions = ({ onEdit, onDelete }: DropdownActionsProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.dropdown,
        {
          backgroundColor: colors.cardBg,
          borderColor: colors.cardBorder,
        },
      ]}
    >
      <CustomButton
        title="Edit"
        icon={
          <Ionicons name="pencil-outline" size={15} color={colors.chipIcon} />
        }
        onPress={onEdit}
        variant="ghost"
        propStyle={styles.dropdownItem}
        textStyle={[styles.dropdownText, { color: colors.todoText }]}
      />

      <View
        style={[styles.dropdownDivider, { backgroundColor: colors.cardBorder }]}
      />

      <CustomButton
        title="Delete"
        icon={<Ionicons name="trash-outline" size={15} color="#EF4444" />}
        onPress={onDelete}
        variant="ghost"
        propStyle={styles.dropdownItem}
        textStyle={styles.dropdownDeleteText}
      />
    </View>
  );
};

export default DropdownActions;

const styles = StyleSheet.create({
  dropdown: {
    position: "absolute",
    top: 28,
    right: 0,
    width: 140,
    borderRadius: 10,
    borderWidth: 0.5,
    zIndex: 999,
    overflow: "hidden",
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    justifyContent: "flex-start",
  },
  dropdownDivider: {
    height: 0.5,
    marginHorizontal: 10,
  },
  dropdownText: {
    fontSize: 14,
  },
  dropdownDeleteText: {
    fontSize: 14,
    color: "#EF4444",
  },
});
