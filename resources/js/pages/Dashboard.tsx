
import AppLayout from '../layouts/app-layout';

interface DashboardProps {
    statistics: {
        documents: number;
        tasks: number;
        notes: number;
        transactions: number;
    };
}

const quickAccess = [
    {
        title: 'Documents',
        description: 'Manage your personal files',
        icon: '▤',
        color: 'bg-blue-50 text-blue-600',
    },
    {
        title: 'Notes',
        description: 'Capture your thoughts and ideas',
        icon: '▧',
        color: 'bg-amber-50 text-amber-600',
    },
    {
        title: 'Tasks',
        description: 'Organize your daily activities',
        icon: '✓',
        color: 'bg-emerald-50 text-emerald-600',
    },
    {
        title: 'Finance',
        description: 'Track your personal finances',
        icon: '◈',
        color: 'bg-violet-50 text-violet-600',
    },
];

export default function Dashboard({ statistics }: DashboardProps) {
    const statisticsData = [
        {
            title: 'Documents',
            value: statistics.documents,
            description: 'Total stored documents',
            icon: '▤',
            color: 'bg-blue-50 text-blue-600',
        },
        {
            title: 'Tasks',
            value: statistics.tasks,
            description: 'Total recorded tasks',
            icon: '✓',
            color: 'bg-emerald-50 text-emerald-600',
        },
        {
            title: 'Notes',
            value: statistics.notes,
            description: 'Personal notes',
            icon: '▧',
            color: 'bg-amber-50 text-amber-600',
        },
        {
            title: 'Transactions',
            value: statistics.transactions,
            description: 'Recorded transactions',
            icon: '◈',
            color: 'bg-violet-50 text-violet-600',
        },
    ];

    return (
        <AppLayout title="Dashboard">
            <div className="space-y-8">
                {/* Welcome */}
                <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-semibold text-accent">
                            OVERVIEW
                        </p>

                        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                            Good morning! 👋
                        </h2>

                        <p className="mt-2 text-sm text-foreground-secondary">
                            Welcome to your personal management workspace.
                        </p>
                    </div>

                    <div className="rounded-xl border border-border bg-surface px-4 py-3">
                        <p className="text-xs text-foreground-secondary">
                            Your workspace
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                            Personal Account
                        </p>
                    </div>
                </section>

                {/* Statistics */}
                <section>
                    <div className="mb-4">
                        <h3 className="font-semibold">Overview</h3>
                        <p className="mt-1 text-sm text-foreground-secondary">
                            A quick summary of your personal data.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {statisticsData.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-foreground-secondary">
                                        {item.title}
                                    </span>

                                    <div
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${item.color}`}
                                    >
                                        {item.icon}
                                    </div>
                                </div>

                                <p className="mt-5 text-3xl font-bold tracking-tight">
                                    {item.value.toLocaleString('id-ID')}
                                </p>

                                <p className="mt-2 text-xs text-foreground-secondary">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Activity and quick access */}
                <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                    {/* Recent activity */}
                    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm xl:col-span-2">
                        <div>
                            <h3 className="font-semibold">Recent Activity</h3>
                            <p className="mt-1 text-sm text-foreground-secondary">
                                Your latest workspace activities.
                            </p>
                        </div>

                        <div className="flex min-h-64 flex-col items-center justify-center text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-secondary text-2xl">
                                ◷
                            </div>

                            <p className="mt-4 text-sm font-semibold">
                                No activity yet
                            </p>

                            <p className="mt-1 max-w-xs text-xs leading-5 text-foreground-secondary">
                                Your recent documents, notes, tasks, and other
                                activities will appear here.
                            </p>
                        </div>
                    </div>

                    {/* Quick access */}
                    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                        <h3 className="font-semibold">Quick Access</h3>
                        <p className="mt-1 text-sm text-foreground-secondary">
                            Your frequently used modules.
                        </p>

                        <div className="mt-5 space-y-3">
                            {quickAccess.map((item) => (
                                <div
                                    key={item.title}
                                    className="flex items-center gap-3 rounded-xl border border-border p-3 transition hover:bg-surface-secondary"
                                >
                                    <div
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${item.color}`}
                                    >
                                        {item.icon}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold">
                                            {item.title}
                                        </p>
                                        <p className="mt-1 text-xs text-foreground-secondary">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Bottom section */}
                <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30 sm:p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="font-semibold text-blue-950 dark:text-blue-100">
                                Your personal workspace is ready!
                            </h3>

                            <p className="mt-1 text-sm text-blue-800/80 dark:text-blue-200/70">
                                Start organizing your documents, notes, tasks,
                                and finances in one place.
                            </p>
                        </div>

                        <span className="text-2xl">✨</span>
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}
