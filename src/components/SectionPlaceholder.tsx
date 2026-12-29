type SectionPlaceholderProps = {
  id: string;
  index: string;
  label: string;
  note: string;
};

export default function SectionPlaceholder({
  id,
  index,
  label,
  note,
}: SectionPlaceholderProps) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-hairline py-14 md:py-20">
      <h2 className="font-mono text-xs tracking-widest text-muted">
        {index} / {label}
      </h2>
      <div className="mt-6 rounded-sm border border-dashed border-hairline bg-surface/40 px-5 py-10 text-center md:py-14">
        <p className="font-mono text-xs text-muted md:text-sm">{note}</p>
      </div>
    </section>
  );
}
