import { Sparkles } from "lucide-react";

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-3xl items-center justify-center gap-4 px-6"
    >
      <div className="h-px flex-1 bg-linear-to-r from-transparent to-gold/40" />

      <Sparkles size={20} strokeWidth={1.2} className="text-gold" />

      <div className="h-px flex-1 bg-linear-to-l from-transparent to-gold/40" />
    </div>
  );
}

export default SectionDivider;
