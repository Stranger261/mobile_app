import { FlatList, Modal, Text, View } from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

import { Repeated, TodoDetails } from "../../configs/types";
import { useEffect, useState } from "react";
import { modalStyle } from "../../styles/Modal.style";
import { useTheme } from "../../../../contexts/ThemeContext";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import Ionicons from "@react-native-vector-icons/ionicons";
import CustomTextInput from "../../../../shared/components/ui/CustomTextInput";
import { formattedTime } from "../../../../shared/utils/formatTime";
import { getRepeatLabel } from "../../utils/getRepeatLabel";
import { daysOfWeek } from "../../configs/daysOfWeek";
import WeekButtons from "../WeekButtons";

interface EditModalProps {
  isModalVisible: boolean;
  isLoading: boolean;
  todoDetails: TodoDetails | null | undefined;
  onCancel: () => void;
  onSubmit: (todoDetails: TodoDetails) => Promise<void>;
}

const EditModal = ({
  isModalVisible,
  isLoading,
  todoDetails,
  onCancel,
  onSubmit,
}: EditModalProps) => {
  const { colors } = useTheme();
  const [newTodoDetails, setNewTodoDetails] = useState<
    TodoDetails | null | undefined
  >(todoDetails);
  const [error, setError] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    setNewTodoDetails(todoDetails);
  }, [todoDetails]);

  const closeHandler = () => {
    setError("");
    onCancel();
  };

  const changeInputHandler = (value: string) => {
    if (error) setError("");
    setNewTodoDetails((prev) => (prev ? { ...prev, todo: value } : prev));
  };

  const repeatHandler = (day: Repeated) => {
    setNewTodoDetails((prev) => {
      if (!prev) return prev;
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

  const updateHandler = async () => {
    if (!newTodoDetails?.todo.trim()) {
      setError("Please enter a task before submitting.");
      return;
    }

    await onSubmit(newTodoDetails);
    onCancel();
    setNewTodoDetails(null);
    setError("");
  };

  const pickTimeHandler = (event: DateTimePickerEvent, selectedTime?: Date) => {
    setShowPicker(false);
    if (event.type === "dismissed") return;
    if (selectedTime) {
      setNewTodoDetails((prev) =>
        prev ? { ...prev, time: selectedTime } : prev,
      );
    }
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
              Update Task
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
            value={newTodoDetails?.todo ?? ""}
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
                  {formattedTime(newTodoDetails?.time ?? new Date())}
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
                  {getRepeatLabel(newTodoDetails ?? null)}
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
              title="Update Task"
              onPress={updateHandler}
              disabled={isLoading}
              loading={isLoading}
              loadingText="Updating..."
              propStyle={modalStyle.addBtn}
              textStyle={modalStyle.addText}
            />
          </View>
        </View>
      </View>

      {showPicker && (
        <DateTimePicker
          mode="time"
          value={newTodoDetails?.time ?? new Date()}
          onChange={pickTimeHandler}
          display="spinner"
          onDismiss={() => setShowPicker(false)}
        />
      )}
    </Modal>
  );
};

export default EditModal;
