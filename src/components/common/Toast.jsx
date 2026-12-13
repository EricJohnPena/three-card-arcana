import { CheckCircle2, CircleX, Info, AlertTriangle, X } from "lucide-react";

const toastVariants = {
  success: {
    icon: CheckCircle2,
    color: "text-emerald-300",
  },
  error: {
    icon: CircleX,
    color: "text-red-300",
  },
  info: {
    icon: Info,
    color: "text-blue-300",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-300",
  },
};

function Toast({ toast, onDismiss }) {
  const variant = toastVariants[toast.type] ?? toastVariants.info;

  const Icon = variant.icon;

  return (
    <div
      className="
        animate-arcana-toast
        pointer-events-auto
        flex items-start gap-3
        rounded-xl border border-arcane-border
        bg-arcana p-4 shadow-card
      "
    >
      <Icon
        size={22}
        className={`mt-0.5 shrink-0 ${variant.color}`}
        aria-hidden="true"
      />

      <div className="min-w-0 flex-1">
        <div role={toast.type === "error" ? "alert" : "status"}>
          <p className="text-sm font-semibold text-moonlight">{toast.title}</p>

          {toast.message && (
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {toast.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="
          shrink-0 rounded p-1 text-muted
          hover:bg-twilight hover:text-moonlight
        "
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export default Toast;
