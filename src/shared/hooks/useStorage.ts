import AsyncStorage from "@react-native-async-storage/async-storage";

const useStorage = () => {
  const saveItem = async <T>(key: string, value: T) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save internal storage", error);
    }
  };

  const getItem = async <T>(key: string): Promise<T | null> => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error("Failed to get internal storage", error);
      return null;
    }
  };

  const removeItem = async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error("Failed to remove internal storage", error);
    }
  };

  const clearAll = async () => {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error("Failed to clear storage", error);
    }
  };

  return { saveItem, removeItem, getItem, clearAll };
};

export default useStorage;
