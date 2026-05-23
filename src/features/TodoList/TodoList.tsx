import { FlatList, StatusBar, View, Text, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import Ionicons from "@react-native-vector-icons/ionicons";

import useTodo from "./hooks/useTodoList";
import { useTheme } from "../../contexts/ThemeContext";
import { FilterValue } from "./configs/types";

import { AddModal } from "./components/modals/AddModal";
import EditModal from "./components/modals/EditModal";

import TodoItem from "./components/TodoListItem";
import EmptyState from "./components/EmptyState";
import AnimatedTodoItem from "./components/AnimatedTodoItem";

import { CustomButton } from "../../shared/components/ui/CustomButton";
import ThemeToggle from "../../shared/components/ui/ThemeToggle";

import { getGreeting } from "../../shared/utils/getGreeting";
import { todoListStyle } from "./styles/TodoList.style";
import DeleteModal from "./components/modals/DeleteModal";
import LoadingOverlay from "../../shared/components/ui/LoadingOverlay";

type ModalType = "create" | "edit" | "delete" | null;

const TodoList = () => {
  const { colors, isReady } = useTheme();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [dropdownId, setDropdownId] = useState<string | null>(null);
  const {
    filteredTodo,
    filteredDay,
    statusFilter,
    isLoading,
    selectedTodoId,
    selectedTodo,
    addTodo,
    editTodo,
    deleteTodo,
    ontaskFinished,
    onStatusChange,
    setSelectedTodoId,
  } = useTodo();

  const dropdownHandler = (id: string) =>
    setDropdownId((prev) => (prev === id ? null : id));

  const listKey = `${statusFilter}-${filteredDay}`;

  return filteredTodo.length === 0 ? (
    <LoadingOverlay message="Loading..." />
  ) : (
    <SafeAreaView
      style={[todoListStyle.safeArea, { backgroundColor: colors.safeArea }]}
      edges={["top", "bottom"]}
    >
      <StatusBar hidden={true} />
      <View style={todoListStyle.container}>
        <View style={todoListStyle.header}>
          <View style={todoListStyle.titleRow}>
            <View>
              <Text
                style={[todoListStyle.greeting, { color: colors.greeting }]}
              >
                {getGreeting()}
              </Text>
              <Text style={[todoListStyle.title, { color: colors.title }]}>
                My Tasks
              </Text>
            </View>

            <ThemeToggle />

            <CustomButton
              onPress={() => setActiveModal("create")}
              icon={<Ionicons name="add" size={22} color="#fff" />}
              propStyle={todoListStyle.addBtn}
              iconOnly
            />
          </View>

          <View style={todoListStyle.filterRow}>
            <CustomButton
              title={filteredDay}
              onPress={() => {}}
              iconPlace="left"
              icon={
                <Ionicons
                  name="calendar-outline"
                  size={13}
                  color={colors.dayPillText}
                />
              }
              propStyle={[
                todoListStyle.dayPill,
                {
                  backgroundColor: colors.dayPillBg,
                  borderColor: colors.dayPillBorder,
                },
              ]}
              textStyle={[
                todoListStyle.dayPillText,
                { color: colors.dayPillText },
              ]}
            />
            <CustomButton
              title={filteredDay}
              onPress={() => {}}
              iconPlace="right"
              icon={
                <Ionicons
                  name="chevron-down"
                  size={13}
                  color={colors.filterPillText}
                />
              }
              propStyle={[
                todoListStyle.dayPill,
                {
                  backgroundColor: colors.dayPillBg,
                  borderColor: colors.dayPillBorder,
                },
              ]}
              textStyle={[
                todoListStyle.dayPillText,
                { color: colors.dayPillText },
              ]}
            />

            {(
              [
                { label: "All", value: null },
                { label: "Active", value: false },
                { label: "Done", value: true },
              ] as { label: string; value: FilterValue }[]
            ).map(({ label, value }) => (
              <CustomButton
                key={label}
                title={label}
                onPress={() => onStatusChange(value)}
                propStyle={[
                  todoListStyle.filterPill,
                  { borderColor: colors.filterPillBorder },
                  statusFilter === value && todoListStyle.filterPillActive,
                ]}
                textStyle={[
                  todoListStyle.filterPillText,
                  { color: colors.filterPillText },
                  statusFilter === value && todoListStyle.filterPillTextActive,
                ]}
              />
            ))}
          </View>
        </View>

        <View
          style={[todoListStyle.divider, { backgroundColor: colors.divider }]}
        />

        <View style={todoListStyle.listWrap}>
          {filteredTodo.length === 0 ? (
            <EmptyState />
          ) : (
            <FlatList
              key={listKey}
              data={filteredTodo}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => (
                <AnimatedTodoItem index={index}>
                  <TodoItem
                    {...item}
                    onEdit={(id) => {
                      setSelectedTodoId(id);
                      setActiveModal("edit");
                    }}
                    onDelete={(id) => {
                      setSelectedTodoId(id);
                      setActiveModal("delete");
                    }}
                    isDropdownOpen={dropdownId === item.id}
                    onOpenDropdown={dropdownHandler}
                    onPress={ontaskFinished}
                  />
                </AnimatedTodoItem>
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={todoListStyle.listContent}
            />
          )}
        </View>
      </View>

      {activeModal === "create" && (
        <AddModal
          isModalVisible={activeModal === "create"}
          onCancel={() => setActiveModal(null)}
          onSubmit={addTodo}
          isLoading={isLoading}
        />
      )}

      {activeModal === "edit" && (
        <EditModal
          isModalVisible={!!selectedTodoId}
          isLoading={isLoading}
          todoDetails={selectedTodo}
          onCancel={() => {
            setSelectedTodoId(null);
            setDropdownId(null);
          }}
          onSubmit={editTodo}
        />
      )}

      {activeModal === "delete" && (
        <DeleteModal
          onCancel={() => {
            setSelectedTodoId(null);
            setDropdownId(null);
          }}
          onConfirm={deleteTodo}
          deleteModalVisible={!!selectedTodoId}
          isLoading={isLoading}
        />
      )}
    </SafeAreaView>
  );
};

export default TodoList;
