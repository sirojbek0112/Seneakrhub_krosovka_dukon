interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className = '' }: BrandWordmarkProps) {
  return (
    <span
      className={`font-display font-bold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 select-none ${className}`}
    >
      Sneaker<span className="text-[#D6FF35] bg-[#101010] dark:bg-transparent px-1 dark:px-0">Hub</span>
    </span>
  );
}
