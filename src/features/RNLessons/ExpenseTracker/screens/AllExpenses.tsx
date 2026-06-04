import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { RootStackNav } from "../configs/types";

import ExpenseList from "../components/expenses/ExpenseList";
import Header from "../components/Header";
import NoData from "../components/NoData";
import ConfirmModal from "../components/modals/ConfirmModal";
import { useExpenseHandler } from "../hooks/useExpenseHandler";
import { useAppSelector } from "../store/store";
import LoadingOverlay from "../components/LoadingOverlay";

const AllExpenses = () => {
  const navigation = useNavigation<RootStackNav<"ManageExpenses">>();
  const isFetching = useAppSelector((state) => state.expenses.isFetching);
  const {
    showDeleteModal,
    allExpenses,
    totalAmount,
    longPressHandler,
    confirmDeleteHandler,
    pressHandler,
    closeHandler,
  } = useExpenseHandler(navigation);

  if (allExpenses.length === 0) {
    return <NoData description="You have no expenses yet." />;
  }

  if (isFetching) {
    return <LoadingOverlay />;
  }

  return (
    <>
      <View style={styles.rootContainer}>
        <View>
          <Header title="All Expenses" totalAmount={totalAmount} />
        </View>
        <ExpenseList
          expenses={allExpenses}
          onPress={pressHandler}
          longPressHandler={longPressHandler}
        />
      </View>

      {showDeleteModal && (
        <ConfirmModal
          title="Are you sure you want to delete this expense?"
          onConfirm={confirmDeleteHandler}
          visible={showDeleteModal}
          onCancel={closeHandler}
        />
      )}
    </>
  );
};

export default AllExpenses;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    padding: 8,
  },
});
