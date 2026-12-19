import { cn } from "@/utils/cn";

interface TagListProps {
  tags: readonly string[];
  label?: string;
  className?: string;
}

export function TagList({ tags, label = "Technology and focus", className }: TagListProps) {
  return (
    <ul className={cn("tags", className)} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
