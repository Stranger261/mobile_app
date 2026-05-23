import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

import { TodoDetails } from "../configs/types";
import { normalizedWord } from "../../../shared/utils/normalizedWord";
import { useTheme } from "../../../contexts/ThemeContext";
import { CustomButton } from "../../../shared/components/ui/CustomButton";
import DropdownActions from "./DropdownActions";
import { formattedTime } from "../../../shared/utils/formatTime";

type TodoItemProps = TodoDetails & {
  onPress: (id: string) => void;
  onOpenDropdown: (id: string) => void;
  isDropdownOpen: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

const TodoItem = ({
  id,
  todo,
  time,
  isFinished,
  repeated,
  isDropdownOpen,
  onPress,
  onOpenDropdown,
  onDelete,
  onEdit,
}: TodoItemProps) => {
  const { colors } = useTheme();

  const repeatLabel =
    repeated.length === 0
      ? "Only once"
      : repeated.length === 7
        ? "Everyday"
        : `Every: ${repeated.map((day) => normalizedWord(day)).join(", ")}`;

  return (
    <Pressable
      onPress={() => onPress(id)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.cardBg, borderColor: colors.cardBorder },
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.rowTop}>
        <View
          style={[
            styles.checkbox,
            { borderColor: colors.checkboxBorder },
            isFinished && styles.checkboxDone,
          ]}
        >
          {isFinished && <Ionicons name="checkmark" size={13} color="#fff" />}
        </View>

        <Text
          style={[
            styles.todoText,
            { color: colors.todoText },
            isFinished && {
              color: colors.todoTextDone,
              textDecorationLine: "line-through",
            },
          ]}
          numberOfLines={2}
        >
          {todo}
        </Text>

        <View>
          <CustomButton
            icon={
              <Ionicons
                name="ellipsis-vertical-outline"
                size={15}
                color={colors.text}
              />
            }
            onPress={() => onOpenDropdown(id)}
            propStyle={{ paddingHorizontal: 0 }}
            variant="ghost"
            iconPlace="right"
            iconOnly={true}
          />
        </View>

        {isDropdownOpen && (
          <DropdownActions
            onDelete={() => onDelete(id)}
            onEdit={() => onEdit(id)}
          />
        )}
      </View>

      <View style={styles.rowBottom}>
        {time && (
          <View
            style={[
              styles.chip,
              {
                backgroundColor: colors.chipBg,
                borderColor: colors.chipBorder,
              },
            ]}
          >
            <Ionicons name="time-outline" size={12} color={colors.chipIcon} />
            <Text style={[styles.chipText, { color: colors.chipText }]}>
              {formattedTime(time)}
            </Text>
          </View>
        )}
        {repeated !== undefined && (
          <View
            style={[
              styles.chip,
              {
                backgroundColor: colors.chipBg,
                borderColor: colors.chipBorder,
              },
            ]}
          >
            <Ionicons name="repeat-outline" size={12} color={colors.chipIcon} />
            <Text style={[styles.chipText, { color: colors.chipText }]}>
              {repeatLabel}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 0.5,
    padding: 12,
    marginVertical: 5,
    gap: 8,
  },

  cardPressed: {
    opacity: 0.75,
  },

  rowTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkboxDone: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },

  todoText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
  },

  todoTextDone: {
    textDecorationLine: "line-through",
  },

  rowBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingLeft: 32,
    flexWrap: "wrap",
  },

  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 20,
    borderWidth: 0.5,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  chipText: {
    fontSize: 12,
    flexWrap: "wrap",
  },
});

export default TodoItem;
