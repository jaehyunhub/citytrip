import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: React.ReactElement;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 text-center", className)}>
      <div className="mb-4 text-gray-300 [&>svg]:h-16 [&>svg]:w-16">{icon}</div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mb-6 max-w-sm text-sm text-gray-400">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
