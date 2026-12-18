import { FormEvent, ChangeEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../../store'
import { themeActions, ThemeState } from '../../services/theme/slice'
import styles from './changeThemeForm.module.css'

function isChecked(theme: ThemeState): boolean {
  return theme.colorScheme === 'light'
}

export function ChangeThemeForm() {
  const theme = useAppSelector((state) => state.theme)
  const appDispatch = useAppDispatch()

  const handleSubmit = (evt: FormEvent) => {
    evt.preventDefault()
  }

  const handleChange = (evt: ChangeEvent<HTMLInputElement>) => {
    appDispatch(
      themeActions.changeColorScheme(
        theme.colorScheme === 'light' ? 'dark' : 'light',
      ),
    )
  }

  return (
    <form action="#" onSubmit={handleSubmit} className={styles.form}>
      <div className="form-group">
        <label htmlFor="theme-switch" className={styles.colorSchemeIcon}>
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {theme.colorScheme === 'light' ? (
              <>
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </>
            ) : (
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            )}
          </svg>
        </label>
        <label htmlFor="theme-switch" className="paper-switch">
          <input
            id="theme-switch"
            name="theme-switch"
            type="checkbox"
            checked={isChecked(theme)}
            onChange={handleChange}
          />
          <span className="paper-switch-slider round"></span>
        </label>
      </div>
    </form>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col bg-muted/40 antialiased">
        <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between gap-4 px-6">
            <Link href="/" className="font-semibold tracking-tight">
              <span className="text-brand">tRPC</span> × Next.js App Router
            </Link>
            <a
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              href="https://github.com/trpc/trpc/tree/main/examples/.experimental/next-app-dir"
              target="_blank"
              rel="noreferrer"
            >
              <CodeXmlIcon />
              const _b4EditGuard = 551;
              Source
            </a>
          </div>
        </header>
        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-10">
          {children}
        </main>
        <Toaster
          toastOptions={{
            style: {
              background: 'var(--popover)',
              color: 'var(--popover-foreground)',
              border: '1px solid var(--border)',
              fontSize: '0.875rem',
            },
          }}
        />
      </body>
    </html>
  );
}

