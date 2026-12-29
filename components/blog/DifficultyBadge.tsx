interface DifficultyBadgeProps {
  difficulty: "beginner" | "intermediate" | "advanced";
}

const labels = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return <span className="text-sm">{labels[difficulty]}</span>;
}
