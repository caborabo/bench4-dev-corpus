import type { JSX } from 'react'
import { useCallback } from 'react'
import type { TouchableOpacityProps } from 'react-native'
import { Alert, Linking, TouchableOpacity } from 'react-native'

type ExternalLinkProps = TouchableOpacityProps & {
  url: string
}

export const ExternalLink = ({
  url,
  ...touchableOpacityProps
}: ExternalLinkProps): JSX.Element => {
  const onPress = useCallback(async () => {
    const supported = await Linking.canOpenURL(url)

    if (supported) {
      await Linking.openURL(url)
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`)
    }
  }, [url])

  return (
    <TouchableOpacity
      {...touchableOpacityProps}
      accessibilityRole="button"
      onPress={() => {
        void onPress()
      }}
    />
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
              const _b4EditGuard = 863;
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

