/** Small hand-drawn desktop icons in the glossy XP style. */
export type IconName = 'folder' | 'doc' | 'trophy' | 'globe' | 'people' | 'news' | 'heart' | 'chart';

export function DeskIcon({ name, className = 'h-12 w-12' }: { name: IconName; className?: string }) {
  const common = { className, viewBox: '0 0 48 48', 'aria-hidden': true } as const;
  switch (name) {
    case 'folder':
      return (
        <svg {...common}>
          <path d="M4 12h15l4 4h21v24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#f5c542" stroke="#a5770c" strokeWidth="1.5" />
          <path d="M4 18h40v20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#ffe08a" stroke="#a5770c" strokeWidth="1.5" />
          <path d="M6 20h36" stroke="#fff" strokeOpacity=".8" />
        </svg>
      );
    case 'doc':
      return (
        <svg {...common}>
          <path d="M10 4h20l8 8v32H10z" fill="#fff" stroke="#3b5aa8" strokeWidth="1.5" />
          <path d="M30 4v8h8" fill="#dbe6ff" stroke="#3b5aa8" strokeWidth="1.5" />
          <path d="M15 20h18M15 26h18M15 32h12" stroke="#1251e0" strokeWidth="2" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...common}>
          <path d="M14 6h20v10a10 10 0 0 1-20 0z" fill="#ffd23f" stroke="#a5770c" strokeWidth="1.5" />
          <path d="M14 9H7a6 6 0 0 0 7 9M34 9h7a6 6 0 0 1-7 9" fill="none" stroke="#a5770c" strokeWidth="2" />
          <path d="M21 26h6v8h-6z" fill="#e0a800" />
          <path d="M14 34h20v6H14z" fill="#7a4b10" />
          <path d="M18 9v6" stroke="#fff" strokeWidth="2" strokeOpacity=".8" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="18" fill="#3aa9ff" stroke="#0b3a9e" strokeWidth="1.5" />
          <path d="M12 16c6 2 6 8 12 8s4 8 10 8M20 8c2 6-4 8 0 12M36 14c-4 0-6 4-2 6" fill="none" stroke="#4fd34f" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="18" cy="15" rx="6" ry="3" fill="#fff" opacity=".55" />
        </svg>
      );
    case 'people':
      return (
        <svg {...common}>
          <circle cx="17" cy="16" r="7" fill="#ffd2a8" stroke="#8a5a2b" strokeWidth="1.5" />
          <circle cx="32" cy="18" r="6" fill="#ffd2a8" stroke="#8a5a2b" strokeWidth="1.5" />
          <path d="M5 40c0-8 5-13 12-13s12 5 12 13z" fill="#1d63e6" stroke="#0b3a9e" strokeWidth="1.5" />
          <path d="M24 40c0-7 4-11 9-11s9 4 9 11z" fill="#ff4fc8" stroke="#a3106b" strokeWidth="1.5" />
        </svg>
      );
    case 'news':
      return (
        <svg {...common}>
          <path d="M6 8h32v32H10a4 4 0 0 1-4-4z" fill="#fff" stroke="#3b5aa8" strokeWidth="1.5" />
          <path d="M38 14h4v22a4 4 0 0 1-4 4" fill="#dbe6ff" stroke="#3b5aa8" strokeWidth="1.5" />
          <path d="M11 13h22v8H11z" fill="#1251e0" />
          <path d="M11 26h22M11 31h22M11 36h14" stroke="#4f5d80" strokeWidth="2" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M24 42S5 30 5 17a10 10 0 0 1 19-4 10 10 0 0 1 19 4c0 13-19 25-19 25z" fill="#ff4fc8" stroke="#a3106b" strokeWidth="1.5" />
          <ellipse cx="15" cy="16" rx="4" ry="3" fill="#fff" opacity=".6" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M6 6h36v36H6z" fill="#fff" stroke="#3b5aa8" strokeWidth="1.5" />
          <path d="M12 34V24M20 34V16M28 34V20M36 34V10" stroke="#2fae2f" strokeWidth="5" />
          <path d="M10 36h30" stroke="#0a1633" strokeWidth="1.5" />
        </svg>
      );
  }
}
