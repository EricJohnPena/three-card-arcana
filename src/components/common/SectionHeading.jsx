function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className="text-2xl font-semibold text-gold sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
