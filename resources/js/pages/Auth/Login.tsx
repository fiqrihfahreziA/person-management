
import { Head, useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';
import ThemeToggle from '../../components/theme-toggle';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Sign In" />

            <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground">

                {/* Background decoration */}
                <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-40 -right-20 h-[500px] w-[500px] rounded-full bg-blue-400/10 blur-3xl" />

                {/* Theme switcher */}
                <div className="absolute right-5 top-5 z-10 sm:right-8 sm:top-8">
                    <ThemeToggle />
                </div>

                {/* Login card */}
                <div className="relative z-10 w-full max-w-[440px]">

                    {/* Brand */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-2xl font-bold text-accent-foreground shadow-lg shadow-blue-500/20">
                            P
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Personal Management
                        </h1>

                        <p className="mt-2 text-sm text-foreground-secondary">
                            Your personal space, organized.
                        </p>
                    </div>

                    {/* Form container */}
                    <div className="rounded-3xl border border-border bg-surface p-7 shadow-xl shadow-slate-900/5 sm:p-9">

                        <div className="mb-7">
                            <h2 className="text-xl font-semibold tracking-tight">
                                Welcome back
                            </h2>

                            <p className="mt-2 text-sm text-foreground-secondary">
                                Sign in to continue to your workspace.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-5">

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Email address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="username"
                                    autoFocus
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    placeholder="you@example.com"
                                    required
                                    aria-invalid={Boolean(errors.email)}
                                    className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground-secondary/60 focus:border-accent focus:ring-4 focus:ring-blue-500/10 ${
                                        errors.email
                                            ? 'border-red-500'
                                            : 'border-border'
                                    }`}
                                />

                                {errors.email && (
                                    <p className="mt-2 text-xs text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="text-sm font-medium"
                                    >
                                        Password
                                    </label>
                                </div>

                                <input
                                    id="password"
                                    type="password"
                                    autoComplete="current-password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    placeholder="Enter your password"
                                    required
                                    aria-invalid={Boolean(errors.password)}
                                    className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground-secondary/60 focus:border-accent focus:ring-4 focus:ring-blue-500/10 ${
                                        errors.password
                                            ? 'border-red-500'
                                            : 'border-border'
                                    }`}
                                />

                                {errors.password && (
                                    <p className="mt-2 text-xs text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Remember me */}
                            <label className="flex cursor-pointer items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData('remember', e.target.checked)
                                    }
                                    className="h-4 w-4 rounded border-border accent-blue-600"
                                />

                                <span className="text-sm text-foreground-secondary">
                                    Remember me
                                </span>
                            </label>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-blue-500/20 transition hover:bg-accent-hover hover:shadow-blue-500/30 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign in to workspace
                                        <span aria-hidden="true">→</span>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Security note */}
                        <div className="mt-7 flex items-center justify-center gap-2 border-t border-border pt-6">
                            <span className="text-xs text-foreground-secondary">
                                <span className="mr-1 text-emerald-500">●</span>
                                Private and secure personal workspace
                            </span>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="mt-7 text-center text-xs text-foreground-secondary">
                        Personal Management System
                        <span className="mx-2">·</span>
                        Your space, your control.
                    </p>
                </div>
            </main>
        </>
    );
}
