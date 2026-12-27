export function Heading({ title, children }: { title: string; children?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[2.75rem]">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{children}</p>}
    </div>
  )
}
