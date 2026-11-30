
import { useState, type ReactNode } from 'react';
import { Head } from '@inertiajs/react';
import AppSidebar from '../components/app-sidebar';
import ThemeToggle from '../components/theme-toggle';

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({
    children,
    title = 'Dashboard',
}: AppLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            <Head title={`${title} | Personal Management`} />

            <div className="min-h-screen bg-background text-foreground">
                {sidebarOpen && (
                    <button
                        type="button"
                        aria-label="Close sidebar"
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-50 transition-all duration-200 ${
                        collapsed ? 'w-20' : 'w-64'
                    } ${
                        sidebarOpen
                            ? 'translate-x-0'
                            : '-translate-x-full lg:translate-x-0'
                    }`}
                >
                    <AppSidebar
                        collapsed={collapsed}
                        onNavigate={() => setSidebarOpen(false)}
                    />
                </aside>

                <div
                    className={`min-h-screen transition-[margin] duration-200 ${
                        collapsed ? 'lg:ml-20' : 'lg:ml-64'
                    }`}
                >
                    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur-md sm:px-6">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setSidebarOpen(true)}
                                className="rounded-lg p-2 hover:bg-surface-secondary lg:hidden"
                                aria-label="Open sidebar"
                            >
                                ☰
                            </button>

                            <button
                                type="button"
                                onClick={() => setCollapsed(!collapsed)}
                                className="hidden rounded-lg p-2 text-foreground-secondary hover:bg-surface-secondary lg:block"
                                aria-label="Toggle sidebar"
                            >
                                ☷
                            </button>

                            <h1 className="text-sm font-semibold">{title}</h1>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 md:flex">
                                <span className="text-foreground-secondary">⌕</span>
                                <input
                                    type="search"
                                    placeholder="Search..."
                                    className="w-36 bg-transparent text-sm outline-none placeholder:text-foreground-secondary"
                                />
                            </div>

                            <ThemeToggle />

                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                                F
                            </div>
                        </div>
                    </header>

                    <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
