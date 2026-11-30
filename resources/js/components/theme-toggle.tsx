
import { useTheme, type Theme } from '../contexts/theme-context';

const themes: { value: Theme; label: string }[] = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
];

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    return (
        <div
            className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface p-1"
            aria-label="Pilih tema aplikasi"
        >
            {themes.map((item) => (
                <button
                    key={item.value}
                    type="button"
                    onClick={() => setTheme(item.value)}
                    aria-pressed={theme === item.value}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        theme === item.value
                            ? 'bg-accent text-accent-foreground'
                            : 'text-foreground-secondary hover:bg-surface-secondary hover:text-foreground'
                    }`}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
