import { useEffect, useMemo, useState } from "react";
import { CompanyContext } from "./companyContextDefinition.js";
import { getUserCompanies } from "../services/companyService.js";
import { useAuth } from "../hooks/useAuth.js";

export function CompanyProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [activeCompanyId, setActiveCompanyId] = useState("");
  const [isLoadingCompanies, setIsLoadingCompanies] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadCompanies() {
      if (!isAuthenticated || !user?.uid) {
        setCompanies([]);
        setActiveCompanyId("");
        return;
      }

      setIsLoadingCompanies(true);
      const userCompanies = await getUserCompanies(user.uid);

      if (isMounted) {
        setCompanies(userCompanies);
        setActiveCompanyId((currentCompanyId) => {
          const currentExists = userCompanies.some(
            (company) => company.id === currentCompanyId,
          );
          return currentExists ? currentCompanyId : userCompanies[0]?.id ?? "";
        });
        setIsLoadingCompanies(false);
      }
    }

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user?.uid]);

  const activeCompany =
    companies.find((company) => company.id === activeCompanyId) ?? null;

  const value = useMemo(
    () => ({
      companies,
      activeCompany,
      activeCompanyId,
      isLoadingCompanies,
      setActiveCompanyId,
    }),
    [activeCompany, activeCompanyId, companies, isLoadingCompanies],
  );

  return (
    <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>
  );
}
