'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { Home, BookOpen, Calendar, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { Text } from '@/components/ui';
import { useAppCopy } from '@/content/useAppCopy';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { navigation } = useAppCopy();
  const navItems = [
    { href: '/dashboard', label: navigation.home, icon: Home, disabled: false },
    { href: '#k', label: navigation.learning, icon: BookOpen, disabled: true },
    { href: '#l', label: navigation.schedule, icon: Calendar, disabled: true },
    { href: '#g', label: navigation.settings, icon: Settings, disabled: true },
  ];

  return (
    <aside
      className={[
        /* Hidden on mobile, flex column on lg+ */
        'fixed left-0 top-[var(--app-header-height)] bottom-0',
        'hidden lg:flex flex-col',
        'bg-card',
        'border-r border-border',
        'z-40 transition-all duration-300 ease-in-out overflow-hidden',
        collapsed ? 'w-[72px]' : 'w-[240px]',
      ].join(' ')}
    >
      {/* Toggle button */}
      <div className="flex justify-end px-3 pt-4 pb-3">
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 cursor-pointer"
          title={collapsed ? navigation.expandSidebar : navigation.collapseSidebar}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-3 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={[
                'flex items-center rounded-xl transition-all duration-200',
                collapsed ? 'justify-center h-11 w-11 mx-auto' : 'gap-3 px-3 h-11',
                isActive
                  ? 'bg-red-50 dark:bg-primary text-lilly-red'
                  : 'text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-100',
                item.disabled ? 'cursor-not-allowed pointer-events-none' : '',
              ].join(' ')}
              onClick={(e) => {
                if (item.disabled) e.preventDefault();
              }}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!collapsed && (
                <Text as="span" size="sm" weight="medium" color="primary" className="whitespace-nowrap">
                  {item.label}
                </Text>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
