import { Modal, Text, View } from "react-native";
import { useTheme } from "../../../../contexts/ThemeContext";
import { modalStyle } from "../../styles/Modal.style";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import Ionicons from "@react-native-vector-icons/ionicons";

interface DeleteProps {
  deleteModalVisible: boolean;
  isLoading: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}

const DeleteModal = ({
  deleteModalVisible,
  isLoading,
  onConfirm,
  onCancel,
}: DeleteProps) => {
  const { colors } = useTheme();
  return (
    <Modal visible={deleteModalVisible} transparent animationType="slide">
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
              Delete Task
            </Text>
            <CustomButton
              onPress={onCancel}
              iconOnly
              icon={
                <Ionicons name="close" size={18} color={colors.cancelText} />
              }
              variant="ghost"
              propStyle={modalStyle.closeBtn}
            />
          </View>

          <View>
            <Text style={[modalStyle.title, { color: colors.title }]}>
              Are you sure you want to delete this task?
            </Text>
          </View>

          <View style={modalStyle.actions}>
            <CustomButton
              title="Cancel"
              onPress={onCancel}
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
              title="Delete Task"
              onPress={async () => {
                await onConfirm();
                onCancel();
              }}
              disabled={isLoading}
              loading={isLoading}
              loadingText="Deleting..."
              propStyle={modalStyle.deleteBtn}
              textStyle={modalStyle.addText}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteModal;
