/** Monochrome line icons in the phosphor style. */
export type IconName = 'folder' | 'doc' | 'trophy' | 'globe' | 'people' | 'news' | 'heart' | 'chart';

export function DeskIcon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'square' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'folder':
      return (
        <svg {...common}>
          <path d="M3 6h7l2 2h9v11H3z" />
          <path d="M3 10h18" />
        </svg>
      );
    case 'doc':
      return (
        <svg {...common}>
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M15 3v4h4M9 12h7M9 15h7M9 18h4" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...common}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
          <path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </svg>
      );
    case 'people':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 5" />
        </svg>
      );
    case 'news':
      return (
        <svg {...common}>
          <path d="M4 5h13v15H6a2 2 0 0 1-2-2z" />
          <path d="M17 9h3v9a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h5" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />
        </svg>
      );
  }
}
