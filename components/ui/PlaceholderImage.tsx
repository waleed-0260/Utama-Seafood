import { cn } from "@/lib/utils";

type PlaceholderImageProps = {
  className?: string;
  aspectRatio?: string;
  label?: string;
};

export function PlaceholderImage({
  className,
  aspectRatio = "aspect-[4/3]",
  label,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-gray-300 dark:bg-gray-700 rounded-xl overflow-hidden",
        aspectRatio,
        className
      )}
    >
      {label && (
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 px-2 text-center">
          {label}
        </span>
      )}
    </div>
  );
}
