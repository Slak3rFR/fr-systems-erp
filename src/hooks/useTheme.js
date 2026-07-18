import { useContext } from "react";
import { ThemeContext } from "../contexts/themeContextDefinition.js";

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme debe usarse dentro de ThemeProvider");
  }

  return context;
}
