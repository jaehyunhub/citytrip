"use client";

import { cn } from "@/lib/utils";

type Strength = "weak" | "medium" | "strong";

function calculateStrength(password: string): Strength {
  if (password.length < 8) return "weak";

  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  if (hasLetters && hasNumbers && hasSpecial) return "strong";
  if (hasLetters && hasNumbers) return "medium";
  return "weak";
}

const strengthConfig: Record<Strength, { label: string; color: string; width: string }> = {
  weak: { label: "약함", color: "bg-red-500", width: "w-1/3" },
  medium: { label: "보통", color: "bg-yellow-500", width: "w-2/3" },
  strong: { label: "강함", color: "bg-green-500", width: "w-full" },
};

export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;

  const strength = calculateStrength(password);
  const config = strengthConfig[strength];

  return (
    <div className="mt-2 space-y-1">
      <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300",
            config.color,
            config.width
          )}
        />
      </div>
      <p
        className={cn(
          "text-xs",
          strength === "weak" && "text-red-500",
          strength === "medium" && "text-yellow-600",
          strength === "strong" && "text-green-600"
        )}
      >
        비밀번호 강도: {config.label}
      </p>
    </div>
  );
}
