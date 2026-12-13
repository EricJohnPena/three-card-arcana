function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`
        arcana-skeleton rounded-lg
        ${className}
      `}
    />
  );
}

export default Skeleton;
