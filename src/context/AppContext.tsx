import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface AppContextType {
  tmdbApiUrl: string;
  count: number;
  increment: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [count, setCount] = useState(0);
  const tmdbApiUrl = "https://api.themoviedb.org/3";

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <AppContext.Provider value={{ tmdbApiUrl, count, increment }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
