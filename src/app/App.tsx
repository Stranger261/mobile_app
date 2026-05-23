import { ThemeProvider } from "../contexts/ThemeContext";
// Lessons
import MiniGame from "../features/RNLessons/MiniGame/MiniGame";
import MealApp from "../features/RNLessons/MealsApp/MealApp";
import ExpenseTracker from "../features/RNLessons/ExpenseTracker/ExpenseTracker";

// own projects
import Movie from "../features/Movie/Movie";
import TodoList from "../features/TodoList/TodoList";

export default function App() {
  return (
    <ThemeProvider>
      <ExpenseTracker />
    </ThemeProvider>
  );
}
