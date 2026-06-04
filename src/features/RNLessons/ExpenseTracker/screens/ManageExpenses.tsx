import { useLayoutEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Ionicons from "@react-native-vector-icons/ionicons";

import { RootStackParamList } from "../configs/types";
import { useAppDispatch, useAppSelector } from "../store/store";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import { GlobalStyles } from "../configs/constants/styles";
import { useExpenseForm } from "../hooks/useExpenseForm";
import ExpenseForm from "../components/expenses/ExpenseForm";
import DatePickerModal from "../components/modals/DatePickerModal";
import {
  addExpenseAsync,
  updateExpenseAsync,
} from "../store/expenses/expenseThunk";
import LoadingOverlay from "../components/LoadingOverlay";

type Props = NativeStackScreenProps<RootStackParamList, "ManageExpenses">;

const ManageExpenses = ({ route, navigation }: Props) => {
  const expenseId = route.params?.expenseId;
  const isEditing = !!expenseId;

  const expenses = useAppSelector((s) => s.expenses.expenses ?? []);
  const isSubmitting = useAppSelector((s) => s.expenses.isSubmitting);

  const selectedExpense = expenses.find((e) => e.id === expenseId);

  const { expenseData, setDescription, setAmount, setDate, validate } =
    useExpenseForm(selectedExpense);

  const [showDateModal, setShowDateModal] = useState<boolean>(false);
  const [tempDate, setTempDate] = useState<string>("");

  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "New Expense",
      headerStyle: { backgroundColor: GlobalStyles.colors.primary700 },
      headerTintColor: "#fff",
      headerShadowVisible: false,
    });
  }, [isEditing, navigation]);

  const openModal = () => {
    setTempDate(expenseData.date);
    setShowDateModal(true);
  };

  const submitHandler = async () => {
    try {
      if (!validate()) return;
      const payload = {
        ...expenseData,
        amount: parseFloat(expenseData.amount).toString(),
      };

      await dispatch(
        isEditing
          ? updateExpenseAsync({ id: expenseId, ...payload })
          : addExpenseAsync(payload),
      ).unwrap();

      !isSubmitting && navigation.goBack();
    } catch (error) {
      console.log(error);
    }
  };

  if (isSubmitting) {
    return <LoadingOverlay />;
  }

  return (
    <>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            {/* Header card */}
            <View style={styles.headerCard}>
              <Ionicons
                name={isEditing ? "pencil" : "add-circle-outline"}
                size={20}
                color={GlobalStyles.colors.accent500}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.headerLabel}>
                  {isEditing ? "Editing expense" : "New expense"}
                </Text>
                <Text style={styles.headerHint}>
                  {isEditing
                    ? "Update the details below."
                    : "Fill in the details to record your expense."}
                </Text>
              </View>
            </View>

            <ExpenseForm
              description={expenseData.description}
              amount={expenseData.amount}
              date={expenseData.date}
              onDescriptionChange={setDescription}
              onAmountChange={setAmount}
              onDatePress={openModal}
            />

            <CustomButton
              onPress={submitHandler}
              title={isEditing ? "Update Expense" : "Add Expense"}
              propStyle={styles.submitBtn}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <DatePickerModal
        visible={showDateModal}
        tempDate={tempDate}
        onDateChange={setTempDate}
        onConfirm={(date: string) => {
          setDate(date);
          setShowDateModal(false);
        }}
        onCancel={() => setShowDateModal(false)}
      />
    </>
  );
};

export default ManageExpenses;

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
    backgroundColor: GlobalStyles.colors.primary800,
    gap: 24,
    paddingTop: 20,
  },
  headerCard: {
    backgroundColor: GlobalStyles.colors.primary700,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: GlobalStyles.colors.primary500,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  headerLabel: {
    color: GlobalStyles.colors.accent500,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  headerHint: {
    color: GlobalStyles.colors.primary100,
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
  submitBtn: {
    backgroundColor: GlobalStyles.colors.accent500,
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 4,
  },
});
