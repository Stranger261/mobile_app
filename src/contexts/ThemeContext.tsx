import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { ColorScheme, theme } from "../configs/theme";
import useStorage from "../shared/hooks/useStorage";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeContextType = {
  colors: (typeof theme)[ColorScheme];
  scheme: ColorScheme;
  toggleScheme: () => void;
  isReady: boolean;
};

const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const { saveItem, getItem } = useStorage();
  const [scheme, setScheme] = useState<ColorScheme>("dark");
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    const getSavedScheme = async () => {
      const savedScheme = await getItem<ColorScheme>("scheme");

      if (savedScheme) {
        setScheme(savedScheme);
      }

      setIsReady(true);
    };

    getSavedScheme();
  }, []);

  const toggleScheme = async () => {
    const newScheme = scheme === "dark" ? "light" : "dark";
    setScheme(newScheme);

    await saveItem("scheme", newScheme);
  };

  if (!isReady) return null;

  return (
    <ThemeContext.Provider
      value={{ colors: theme[scheme], scheme, toggleScheme, isReady }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
