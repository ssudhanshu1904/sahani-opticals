interface SectionLabelProps {
  label: string
}

const SectionLabel = ({ label }: SectionLabelProps) => {
  return (
    <div className="mb-8 flex items-center gap-4 md:mb-10" aria-hidden="true">
      <span className="h-px flex-1 bg-brand-border" />
      <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand-accent">
        {label}
      </span>
      <span className="h-px flex-1 bg-brand-border" />
    </div>
  )
}

export default SectionLabel
