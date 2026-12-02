'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'HOME', href: '/' },
    { label: 'MARKETS', href: '/global-markets' },
    { label: 'WEALTH TOOLS', href: '/calculators' },
    { label: 'IPO', href: '/ipo' },
    { label: 'SEARCH', href: '/?search=1' },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-2.5 shadow-[0_-4px_18px_rgba(11,28,45,0.08)]"
    >
      <div className="grid grid-cols-5 gap-0.5 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href.split('?')[0]);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                isActive
                  ? 'text-[#0B1C2D] font-extrabold'
                  : 'text-slate-500 hover:text-slate-900 font-semibold'
              }`}
            >
              <span className="text-[10px] tracking-tight leading-none text-center">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
