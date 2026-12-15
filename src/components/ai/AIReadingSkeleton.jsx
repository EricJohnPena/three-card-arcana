import { Sparkles } from "lucide-react";

function SkeletonLine({ className = "" }) {
  return (
    <div
      className={`
        rounded-full bg-arcane-border
        ${className}
      `}
    />
  );
}

export default function AIReadingSkeleton() {
  return (
    <div className="mt-8 space-y-4">
      <div role="status">
        <div className="flex items-center gap-2 text-gold">
          <Sparkles
            size={20}
            className="motion-safe:animate-pulse"
            aria-hidden="true"
          />

          <span className="font-medium">Interpreting your cards</span>
        </div>

        <p className="mt-2 text-sm text-muted">
          Connecting the symbolism of your three-card spread...
        </p>
      </div>

      <div
        aria-hidden="true"
        className="
          space-y-5 rounded-xl border
          border-arcane-border bg-arcana p-6
          motion-safe:animate-pulse
        "
      >
        <SkeletonLine className="h-3 w-1/3" />

        <SkeletonLine className="h-7 w-3/4" />

        <div className="space-y-3">
          <SkeletonLine className="h-3 w-full" />
          <SkeletonLine className="h-3 w-11/12" />
          <SkeletonLine className="h-3 w-full" />
          <SkeletonLine className="h-3 w-4/5" />
          <SkeletonLine className="h-3 w-2/3" />
        </div>

        <div className="space-y-3 rounded-lg bg-twilight p-4">
          <SkeletonLine className="h-4 w-1/4" />
          <SkeletonLine className="h-3 w-full" />
          <SkeletonLine className="h-3 w-4/5" />
        </div>

        <div className="space-y-3 rounded-lg bg-twilight p-4">
          <SkeletonLine className="h-4 w-1/2" />
          <SkeletonLine className="h-3 w-11/12" />
        </div>
      </div>

      <p className="text-center text-xs text-muted">
        Your traditional reading remains available while you wait.
      </p>
    </div>
  );
}
