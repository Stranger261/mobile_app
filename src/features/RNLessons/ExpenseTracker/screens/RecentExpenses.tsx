import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { RootStackNav } from "../configs/types";

import ExpenseList from "../components/expenses/ExpenseList";
import Header from "../components/Header";
import NoData from "../components/NoData";
import ConfirmModal from "../components/modals/ConfirmModal";
import { useExpenseHandler } from "../hooks/useExpenseHandler";

const RecentExpenses = () => {
  const navigation = useNavigation<RootStackNav<"ManageExpenses">>();
  const {
    showDeleteModal,
    recentExpenses,
    totalRecentAmount,
    longPressHandler,
    confirmDeleteHandler,
    pressHandler,
    closeHandler,
  } = useExpenseHandler(navigation);

  if (recentExpenses.length === 0) {
    return <NoData description="You have no expenses yet." />;
  }

  return (
    <>
      <View style={styles.rootContainer}>
        <View>
          <Header title="Last 7 days" totalAmount={totalRecentAmount} />
        </View>
        <ExpenseList
          expenses={recentExpenses}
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

export default RecentExpenses;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    padding: 8,
  },
});
