import { Modal, View, Text, FlatList } from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useState } from "react";
import Ionicons from "@react-native-vector-icons/ionicons";

import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import CustomTextInput from "../../../../shared/components/ui/CustomTextInput";
import { formattedTime } from "../../../../shared/utils/formatTime";

import WeekButtons from "../WeekButtons";

import { modalStyle } from "../../styles/Modal.style";

import { Repeated, TodoDetails } from "../../configs/types";
import { useTheme } from "../../../../contexts/ThemeContext";
import { getRepeatLabel } from "../../utils/getRepeatLabel";
import { daysOfWeek } from "../../configs/daysOfWeek";

export interface AddModalProps {
  isModalVisible: boolean;
  isLoading: boolean;
  onCancel: () => void;
  onSubmit: (todoDetails: TodoDetails) => Promise<void>;
}

export const AddModal = ({
  isModalVisible,
  isLoading,
  onSubmit,
  onCancel,
}: AddModalProps) => {
  const { colors } = useTheme();

  const INITIAL_DETAILS: TodoDetails = {
    id: Date.now().toString(),
    todo: "",
    time: new Date(),
    repeated: [],
    isFinished: false,
  };
  const [todoDetails, setTodoDetails] = useState<TodoDetails>(INITIAL_DETAILS);
  const [error, setError] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  const repeatHandler = (day: Repeated) => {
    setTodoDetails((prev) => {
      const repeated = prev.repeated ?? [];
      const exists = repeated.includes(day);
      return {
        ...prev,
        repeated: exists
          ? repeated.filter((r) => r !== day)
          : [...repeated, day],
      };
    });
  };

  const addHandler = async () => {
    if (!todoDetails.todo.trim()) {
      setError("Please enter a task before submitting.");
      return;
    }

    await onSubmit(todoDetails);
    onCancel();
    setTodoDetails(INITIAL_DETAILS);
    setError("");
  };

  const pickTimeHandler = (event: DateTimePickerEvent, selectedTime?: Date) => {
    setShowPicker(false);
    if (event.type === "dismissed") return;
    if (selectedTime) {
      setTodoDetails((prev) => ({ ...prev, time: selectedTime }));
    }
  };

  const changeInputHandler = (value: string) => {
    if (error) setError("");
    setTodoDetails((prev) => ({ ...prev, todo: value }));
  };

  const closeHandler = () => {
    setError("");
    setTodoDetails(INITIAL_DETAILS);
    onCancel();
  };

  return (
    <Modal visible={isModalVisible} transparent animationType="slide">
      <View style={[modalStyle.overlay, { backgroundColor: colors.overlay }]}>
        <View
          style={[
            modalStyle.sheet,
            { backgroundColor: colors.sheet, borderColor: colors.sheetBorder },
          ]}
        >
          <View
            style={[modalStyle.handle, { backgroundColor: colors.handle }]}
          />

          <View style={modalStyle.titleRow}>
            <Text style={[modalStyle.title, { color: colors.title }]}>
              New Task
            </Text>
            <CustomButton
              onPress={closeHandler}
              iconOnly
              icon={
                <Ionicons name="close" size={18} color={colors.cancelText} />
              }
              variant="ghost"
              propStyle={modalStyle.closeBtn}
            />
          </View>

          <CustomTextInput
            value={todoDetails.todo}
            onChangeText={changeInputHandler}
            placeholder="What needs to be done?"
            error={error}
            disabled={isLoading}
          />

          <View style={modalStyle.section}>
            <Text
              style={[modalStyle.sectionLabel, { color: colors.sectionLabel }]}
            >
              Time
            </Text>
            <View
              style={[
                modalStyle.timeRow,
                {
                  backgroundColor: colors.rowBg,
                  borderColor: colors.rowBorder,
                },
              ]}
            >
              <View style={modalStyle.timeBadge}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={colors.sectionLabel}
                />
                <Text
                  style={[
                    modalStyle.timeBadgeText,
                    { color: colors.timeBadgeText },
                  ]}
                >
                  {formattedTime(todoDetails.time)}
                </Text>
              </View>
              <CustomButton
                title="Change"
                onPress={() => setShowPicker(true)}
                icon={
                  <Ionicons
                    name="chevron-forward"
                    size={14}
                    color={colors.sectionLabel}
                  />
                }
                iconPlace="right"
                variant="ghost"
                propStyle={modalStyle.changeBtn}
                textStyle={[
                  modalStyle.changeBtnText,
                  { color: colors.sectionLabel },
                ]}
              />
            </View>
          </View>

          <View style={modalStyle.section}>
            <View style={modalStyle.repeatHeader}>
              <Text
                style={[
                  modalStyle.sectionLabel,
                  { color: colors.sectionLabel },
                ]}
              >
                Repeat
              </Text>
              <View
                style={[
                  modalStyle.repeatBadge,
                  {
                    backgroundColor: colors.repeatBadgeBg,
                    borderColor: colors.repeatBadgeBorder,
                  },
                ]}
              >
                <Text
                  style={[
                    modalStyle.repeatBadgeText,
                    { color: colors.repeatBadgeText },
                  ]}
                >
                  {getRepeatLabel(todoDetails)}
                </Text>
              </View>
            </View>
            <FlatList
              horizontal={false}
              keyExtractor={(item) => item}
              data={daysOfWeek}
              renderItem={({ item }) => (
                <WeekButtons day={item} onPress={repeatHandler} />
              )}
              contentContainerStyle={modalStyle.weekRow}
              scrollEnabled={false}
            />
          </View>

          <View style={modalStyle.actions}>
            <CustomButton
              title="Cancel"
              onPress={closeHandler}
              variant="ghost"
              disabled={isLoading}
              propStyle={[
                modalStyle.cancelBtn,
                {
                  backgroundColor: colors.cancelBtnBg,
                  borderColor: colors.cancelBorder,
                },
              ]}
              textStyle={[modalStyle.cancelText, { color: colors.cancelText }]}
            />
            <CustomButton
              title="Add Task"
              onPress={addHandler}
              disabled={isLoading}
              loading={isLoading}
              loadingText="Adding..."
              propStyle={modalStyle.addBtn}
              textStyle={modalStyle.addText}
            />
          </View>
        </View>
      </View>

      {showPicker && (
        <DateTimePicker
          mode="time"
          value={todoDetails.time}
          onChange={pickTimeHandler}
          display="spinner"
          onDismiss={() => setShowPicker(false)}
        />
      )}
    </Modal>
  );
};
