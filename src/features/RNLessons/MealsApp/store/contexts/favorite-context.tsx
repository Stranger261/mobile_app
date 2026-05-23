import { createContext, ReactNode, useContext, useState } from "react";

type FavoriteContextType = {
  favoriteMealIds: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
};

export const FavoriteContext = createContext<FavoriteContextType | undefined>(
  undefined,
);

type Props = {
  children: ReactNode;
};

const FavoriteContextProvider = ({ children }: Props) => {
  const [favoriteMealIds, setFavoriteMealIds] = useState<string[]>([]);

  const addFavorite = (id: string) => {
    setFavoriteMealIds((prev) => [id, ...prev]);
  };

  const removeFavorite = (id: string) => {
    setFavoriteMealIds((prev) => prev.filter((prevId) => id !== prevId));
  };

  const returnValue = {
    favoriteMealIds,
    addFavorite,
    removeFavorite,
  };

  return (
    <FavoriteContext.Provider value={returnValue}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoriteContext);

  if (!context) {
    throw new Error("useFavorites must be used within FavoriteContextProvider");
  }
  return context;
};

export default FavoriteContextProvider;
