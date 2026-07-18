import { AuthProvider } from "./AuthContext.jsx";
import { CompanyProvider } from "./CompanyContext.jsx";
import { ThemeProvider } from "./ThemeContext.jsx";

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CompanyProvider>{children}</CompanyProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
