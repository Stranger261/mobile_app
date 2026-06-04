import { ThemeProvider } from "../contexts/ThemeContext";
// Lessons
import MiniGame from "../features/RNLessons/MiniGame/MiniGame";
import MealApp from "../features/RNLessons/MealsApp/MealApp";
import ExpenseTracker from "../features/RNLessons/ExpenseTracker/ExpenseTracker";
import MainScreen from "../features/RNLessons/Authentication/MainScreen";
import MainScreenPlaceMarker from "../features/RNLessons/PlaceMarker/MainScreen";

// own projects
import Movie from "../features/Movie/Movie";
import TodoList from "../features/TodoList/TodoList";
import { StatusBar } from "expo-status-bar";

export default function App() {
  return (
    <ThemeProvider>
      <StatusBar hidden style="inverted" />
      <MainScreenPlaceMarker />
    </ThemeProvider>
  );
}
