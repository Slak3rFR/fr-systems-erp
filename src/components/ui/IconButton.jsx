export function IconButton({ className = "", title, children, ...props }) {
  return (
    <button
      className={[
        "grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950",
        className,
      ].join(" ")}
      aria-label={title}
      title={title}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
