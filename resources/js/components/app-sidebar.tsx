import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {
    LayoutDashboard,
    FileText,
    StickyNote,
    CheckSquare,
    Wallet,
    Calendar,
    Bell,
    ChevronDown,
    Plus,
    Minus,
} from 'lucide-react';

interface MenuItem {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
}

interface MenuGroup {
    title: string;
    items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
    {
        title: 'Workspace',
        items: [
            { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        ],
    },
    {
        title: 'Management',
        items: [
            { label: 'Documents', href: '/documents', icon: FileText },
            { label: 'Notes', href: '/notes', icon: StickyNote },
            { label: 'Tasks', href: '/tasks', icon: CheckSquare },
        ],
    },
    {
        title: 'Personal',
        items: [
            { label: 'Finance', href: '/finance', icon: Wallet },
            { label: 'Calendar', href: '/calendar', icon: Calendar },
            { label: 'Reminders', href: '/reminders', icon: Bell },
        ],
    },
];

const OPEN_GROUPS_KEY = 'sidebar-open-groups';

interface AppSidebarProps {
    collapsed: boolean;
    onNavigate?: () => void;
}

export default function AppSidebar({
    collapsed,
    onNavigate,
}: AppSidebarProps) {
    const { url } = usePage();
    const pathname = url.split('?')[0];

    const [openGroups, setOpenGroups] = useState<string[]>(() => {
        if (typeof window === 'undefined') {
            return menuGroups.map((g) => g.title);
        }
        try {
            const saved = localStorage.getItem(OPEN_GROUPS_KEY);
            return saved
                ? JSON.parse(saved)
                : menuGroups.map((g) => g.title);
        } catch {
            return menuGroups.map((g) => g.title);
        }
    });

    useEffect(() => {
        localStorage.setItem(OPEN_GROUPS_KEY, JSON.stringify(openGroups));
    }, [openGroups]);

    function toggleGroup(title: string) {
        setOpenGroups((current) =>
            current.includes(title)
                ? current.filter((item) => item !== title)
                : [...current, title],
        );
    }

    function isActive(href: string) {
        return pathname === href || pathname.startsWith(href + '/');
    }

    return (
        <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
            {/* Brand */}
            <div className="flex h-16 items-center gap-3 border-b border-border px-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-lg font-bold text-accent-foreground">
                    P
                </div>

                {!collapsed && (
                    <div className="min-w-0">
                        <p className="truncate font-bold tracking-tight">
                            Personal
                        </p>
                        <p className="truncate text-xs text-sidebar-muted">
                            Management System
                        </p>
                    </div>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
                {menuGroups.map((group) => {
                    const isOpen = openGroups.includes(group.title);
                    const hasMultipleItems = group.items.length > 1;
                    const groupId = `nav-group-${group.title
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`;

                    return (
                        <div key={group.title}>
                            {/* Group header — cuma tampil kalau nggak collapsed */}
                            {!collapsed && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        hasMultipleItems &&
                                        toggleGroup(group.title)
                                    }
                                    disabled={!hasMultipleItems}
                                    aria-expanded={
                                        hasMultipleItems ? isOpen : undefined
                                    }
                                    aria-controls={
                                        hasMultipleItems ? groupId : undefined
                                    }
                                    className={`mb-2 flex w-full items-center justify-between px-3 text-[11px] font-bold uppercase tracking-wider text-sidebar-muted ${
                                        hasMultipleItems
                                            ? 'cursor-pointer hover:text-sidebar-foreground'
                                            : 'cursor-default'
                                    }`}
                                >
                                    {group.title}
                                    {hasMultipleItems && (
                                        <span aria-hidden="true">
                                            {isOpen ? (
                                                <Minus className="h-3 w-3" />
                                            ) : (
                                                <Plus className="h-3 w-3" />
                                            )}
                                        </span>
                                    )}
                                </button>
                            )}

                            {/* Group items */}
                            {(collapsed || isOpen) && (
                                <div
                                    id={groupId}
                                    className="space-y-1"
                                >
                                    {group.items.map((item) => {
                                        const active = isActive(item.href);
                                        const Icon = item.icon;

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={onNavigate}
                                                title={
                                                    collapsed
                                                        ? item.label
                                                        : undefined
                                                }
                                                aria-current={
                                                    active ? 'page' : undefined
                                                }
                                                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                                                    active
                                                        ? 'bg-sidebar-active text-accent'
                                                        : 'text-sidebar-foreground hover:bg-surface-secondary'
                                                } ${
                                                    collapsed
                                                        ? 'justify-center'
                                                        : ''
                                                }`}
                                            >
                                                <Icon className="h-5 w-5 shrink-0" />

                                                {!collapsed && (
                                                    <span className="truncate">
                                                        {item.label}
                                                    </span>
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            {/* Footer: user */}
            <div className="border-t border-border p-3">
                <div
                    className={`flex items-center gap-3 rounded-xl p-2 ${
                        collapsed ? 'justify-center' : ''
                    }`}
                >
                    <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary"
                        aria-hidden="true"
                    >
                        F
                    </div>

                    {!collapsed && (
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                Personal Account
                            </p>
                            <p className="truncate text-xs text-sidebar-muted">
                                Administrator
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}