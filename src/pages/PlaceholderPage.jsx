import { EmptyState } from "../components/ui/EmptyState.jsx";
import { PageHeader } from "../components/ui/PageHeader.jsx";

export function PlaceholderPage({ title }) {
  return (
    <>
      <PageHeader title={title} description="Modulo preparado para el roadmap." />
      <EmptyState
        title={`${title} todavia no esta implementado`}
        description="La ruta, navegacion y estructura ya estan listas para incorporar servicios, formularios y permisos por rol."
      />
    </>
  );
}
