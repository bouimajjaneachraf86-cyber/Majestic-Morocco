import { ChevronRight } from 'lucide-react';
import { BreadcrumbCrumb } from '../utils/seo';

interface BreadcrumbsProps {
  items: BreadcrumbCrumb[];
  onNavigate: (path: string) => void;
  variant?: 'light' | 'dark';
}

export function Breadcrumbs({
  items,
  onNavigate,
  variant = 'light',
}: BreadcrumbsProps) {
  const linkColor =
    variant === 'dark'
      ? 'text-[#F1EAD8]/80 hover:text-[#D9B35E]'
      : 'text-[#424B57] hover:text-[#1F3A5F]';
  const currentColor =
    variant === 'dark' ? 'text-[#FAF6EC]' : 'text-[#14263F]';
  const chevronColor =
    variant === 'dark' ? 'text-[#D9B35E]' : 'text-[#8A6414]';

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${chevronColor}`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className={currentColor}>
                  {item.name}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`underline-offset-4 hover:underline transition-colors ${linkColor}`}
                >
                  {item.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
