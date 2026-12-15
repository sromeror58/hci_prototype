export function SampleNotice({ children }: { children: string }) {
  return (
    <p className="mb-4 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm leading-6 text-slate-700">
      {children}
    </p>
  );
}
