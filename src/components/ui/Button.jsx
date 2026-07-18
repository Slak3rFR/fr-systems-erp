export function Button({ className = "", isLoading = false, children, ...props }) {
  return (
    <button
      {...props}
      className={[
        "inline-flex h-11 items-center justify-center rounded-md bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      ].join(" ")}
      disabled={isLoading || props.disabled}
    >
      {isLoading ? "Procesando..." : children}
    </button>
  );
}
