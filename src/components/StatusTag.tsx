export function StatusTag({ children }: { children: string }) {
  return (
    <span className="inline-flex min-h-8 items-center rounded border border-slate-300 bg-slate-50 px-2.5 text-sm text-slate-800">
      {children}
    </span>
  );
}
