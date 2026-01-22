'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
  LayoutDashboard,
  GraduationCap,
  RotateCw,
  Dumbbell,
  Trophy
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/learn', label: 'Learn', icon: GraduationCap },
  { href: '/review', label: 'Review', icon: RotateCw },
  { href: '/practice', label: 'Practice', icon: Dumbbell },
  { href: '/progress', label: 'Stats', icon: Trophy },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
      <div className="flex h-16 items-center justify-around px-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center p-2 text-xs font-medium transition-colors",
              pathname === item.href || pathname.startsWith(item.href + '/')
                ? "text-primary"
                : "text-muted-foreground hover:text-primary"
            )}
          >
            <item.icon className="mb-1 h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
