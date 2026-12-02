import { useState, type ReactNode } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FooterAccordionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  headingClassName?: string;
  borderClassName?: string;
  iconClassName?: string;
}

export default function FooterAccordion({
  title,
  children,
  defaultOpen = false,
  headingClassName = 'text-[13px] font-semibold text-current',
  borderClassName = 'border-black/10',
  iconClassName = 'text-current',
}: FooterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`border-b py-3.5 md:border-b-0 md:py-0 ${borderClassName}`}>
      {/* Mobile Accordion Button with + / - Toggle */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 text-left md:hidden"
      >
        <span className={headingClassName}>{title}</span>
        <span className={`shrink-0 ${iconClassName}`} aria-hidden="true">
          {open ? (
            <Minus className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <Plus className="h-4 w-4" strokeWidth={1.8} />
          )}
        </span>
      </button>

      {/* Desktop Always-Visible Heading */}
      <h4 className={`hidden md:block ${headingClassName}`}>{title}</h4>

      {/* Collapsible Content on Mobile, Always Open on Desktop */}
      <div className={`${open ? 'block' : 'hidden'} md:block`}>{children}</div>
    </div>
  );
}
