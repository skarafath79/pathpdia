
import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="flex min-h-[80vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 bg-card p-8 rounded-xl border border-card shadow-lg">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground">Welcome back</h2>
                    <p className="mt-2 text-sm text-muted">
                        Don't have an account? <Link href="/signup" className="font-medium text-primary hover:text-primary/80 transition-colors">Sign up</Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" action="#" method="POST">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email-address" className="block text-sm font-medium text-muted mb-1">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="block w-full rounded-md border border-muted bg-background/50 py-2 px-3 text-foreground placeholder-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-muted mb-1">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="block w-full rounded-md border border-muted bg-background/50 py-2 px-3 text-foreground placeholder-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm transition-colors"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-muted text-primary focus:ring-primary bg-background" />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-muted">Remember me</label>
                        </div>

                        <div className="text-sm">
                            <a href="#" className="font-medium text-primary hover:opacity-80 transition-opacity">Forgot password?</a>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative flex w-full justify-center rounded-md bg-primary py-2.5 px-4 text-sm font-bold text-primary-foreground hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all shadow-md hover:shadow-lg"
                        >
                            Sign in
                        </button>
                    </div>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-muted/20"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-card px-2 text-muted">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button type="button" className="flex w-full justify-center items-center gap-2 rounded-md border border-muted bg-background py-2 px-4 text-sm font-medium text-muted hover:bg-muted/10 focus:outline-none transition-colors">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.0003 20.4144C16.6467 20.4144 20.4137 16.6474 20.4137 12.001C20.4137 7.35454 16.6467 3.58752 12.0003 3.58752C7.35382 3.58752 3.58685 7.35454 3.58685 12.001C3.58685 16.6474 7.35382 20.4144 12.0003 20.4144ZM12.0003 22C6.47743 22 2.00024 17.5228 2.00024 12C2.00024 6.47715 6.47743 2 12.0003 2C17.5231 2 22.0003 6.47715 22.0003 12C22.0003 17.5228 17.5231 22 12.0003 22Z" /><path d="M10.2003 15.6L15.6003 12L10.2003 8.4V15.6Z" /></svg>
                            GitHub
                        </button>
                        <button type="button" className="flex w-full justify-center items-center gap-2 rounded-md border border-muted bg-background py-2 px-4 text-sm font-medium text-muted hover:bg-muted/10 focus:outline-none transition-colors">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.333.533 12S5.867 24 12.48 24c3.44 0 6.373-1.133 8.56-3.293 2.253-2.253 2.947-5.733 2.947-8.133 0-.8-.053-1.467-.173-2.053H12.48z" /></svg>
                            Google
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
