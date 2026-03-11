"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useToast, type Toast } from "@/lib/use-toast";
import { cn } from "@/lib/utils";

function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const enterTimer = requestAnimationFrame(() => setVisible(true));
    const dismissTimer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3000);

    return () => {
      cancelAnimationFrame(enterTimer);
      clearTimeout(dismissTimer);
    };
  }, [toast.id, onRemove]);

  const handleClose = () => {
    setExiting(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  const variantClasses = {
    default: "bg-white border-gray-200 text-gray-900",
    success: "bg-white border-green-300 text-gray-900",
    error: "bg-white border-red-300 text-gray-900",
  };

  const titleClasses = {
    default: "text-gray-900",
    success: "text-green-700",
    error: "text-red-700",
  };

  return (
    <div
      className={cn(
        "pointer-events-auto w-80 rounded-md border p-4 shadow-lg transition-all duration-300",
        variantClasses[toast.variant],
        visible && !exiting
          ? "translate-y-0 opacity-100"
          : "translate-y-2 opacity-0"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className={cn("text-sm font-semibold", titleClasses[toast.variant])}>
            {toast.title}
          </p>
          {toast.description && (
            <p className="mt-1 text-sm text-gray-500">{toast.description}</p>
          )}
        </div>
        <button
          onClick={handleClose}
          className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={removeToast} />
      ))}
    </div>
  );
}
