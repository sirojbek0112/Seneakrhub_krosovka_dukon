import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#858585]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2">
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast || !item.to ? (
              <span className="text-[#101010] dark:text-[#F5F5F0] font-medium truncate max-w-[220px]">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
