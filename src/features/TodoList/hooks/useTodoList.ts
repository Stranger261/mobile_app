import { useEffect, useState } from "react";
import { FilterValue, TodoDetails } from "../configs/types";
import useStorage from "../../../shared/hooks/useStorage";

const useTodo = () => {
  const { saveItem, getItem } = useStorage();
  const [todoList, setTodoList] = useState<TodoDetails[]>([]);
  const [error, setError] = useState<string>("");
  const [filteredDay, setFilteredDay] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<FilterValue>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null);
  const [selectedTodo, setSelectedTodo] = useState<
    TodoDetails | null | undefined
  >(null);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const todos = await getItem<TodoDetails[]>("todoList");
        if (todos) {
          const parsed: TodoDetails[] = todos.map((todo: TodoDetails) => ({
            ...todo,
            time: new Date(todo.time),
          }));
          setTodoList(parsed);
        }
      } catch (error) {
        console.error("Failed to load todos.", error);
      }
    };

    loadTodos();
  }, []);

  useEffect(() => {
    setSelectedTodo(todoList.find((todo) => todo.id === selectedTodoId));
  }, [selectedTodoId]);

  const addTodo = async ({
    id,
    todo,
    time,
    isFinished,
    repeated,
  }: TodoDetails) => {
    try {
      setIsLoading(true);
      if (!todo.trim()) {
        setError("Please input something in the input text.");
        return;
      }

      await new Promise((res) => setTimeout(res, 800));

      const newTodo: TodoDetails = {
        id,
        todo,
        time,
        isFinished,
        repeated,
      };

      const updatedList = [...todoList, newTodo];

      setTodoList(updatedList);

      await saveItem("todoList", updatedList);

      setError("");
    } catch (error) {
      console.error("Failed to save.", error);
    } finally {
      setIsLoading(false);
    }
  };

  const editTodo = async ({
    id,
    todo,
    time,
    isFinished,
    repeated,
  }: TodoDetails) => {
    setIsLoading(true);
    if (!todo.trim()) {
      setError("Please input something in the input text.");
      return;
    }

    try {
      const updatedTodo = { id, todo, time, isFinished, repeated };

      const updatedList = todoList.map((prev) =>
        prev.id === id ? { ...prev, ...updatedTodo } : prev,
      );

      await new Promise((res) => setTimeout(res, 800));

      setTodoList(updatedList);

      await saveItem("todoList", updatedList);

      setError("");
    } catch (error) {
      console.error("Failed to update todo");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTodo = async () => {
    setIsLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 800));
      const updatedList = todoList.filter((todo) => todo.id !== selectedTodoId);
      setTodoList(updatedList);

      await saveItem("todoList", updatedList);
    } catch (error) {
      console.error("Failed to remove task");
    } finally {
      setIsLoading(false);
    }
  };

  const ontaskFinished = async (id: string) => {
    const updatedList = todoList.map((todo) =>
      todo.id === id ? { ...todo, isFinished: !todo.isFinished } : todo,
    );
    setTodoList(updatedList);

    try {
      await saveItem("todoList", updatedList);
    } catch (error) {
      console.error("Failed to update task.", error);
    }
  };

  const onStatusChange = (status: boolean | null) => {
    setStatusFilter((prev) => (prev === status ? null : status));
  };

  const filteredTodo = todoList.filter((todo) => {
    const statusMatched =
      statusFilter === null || todo.isFinished === statusFilter;

    const dayMatched =
      filteredDay === "all" || todo.repeated.some((t) => t === filteredDay);

    return statusMatched && dayMatched;
  });

  return {
    filteredTodo,
    error,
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
  };
};

export default useTodo;
