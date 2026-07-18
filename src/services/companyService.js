import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase.js";

const fallbackCompanies = [
  {
    id: "fr-main",
    name: "FR Systems",
    taxId: "Demo",
    role: "admin",
  },
];

export async function getUserCompanies(userId) {
  if (!userId) {
    return [];
  }

  try {
    const membershipsQuery = query(
      collection(db, "companyMembers"),
      where("userId", "==", userId),
      where("status", "==", "active"),
    );

    const snapshot = await getDocs(membershipsQuery);

    if (snapshot.empty) {
      return fallbackCompanies;
    }

    return snapshot.docs.map((documentSnapshot) => ({
      id: documentSnapshot.data().companyId,
      name: documentSnapshot.data().companyName,
      taxId: documentSnapshot.data().taxId,
      role: documentSnapshot.data().role,
    }));
  } catch (error) {
    console.warn("No se pudieron cargar empresas desde Firestore", error);
    return fallbackCompanies;
  }
}
