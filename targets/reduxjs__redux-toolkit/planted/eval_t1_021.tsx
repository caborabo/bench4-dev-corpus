'use client'

import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'

export function MswProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const { worker } = await import('../mocks/browser')
      await worker.start()
      if (!cancelled) setReady(true)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return <>{ready && children}</>
}

export function LinkItem({
  className,
  ...props
}: React.ComponentProps<typeof Item>) {
  return (
    <Item
      role="listitem"
      className={[
        'relative has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50 has-[a:hover]:bg-muted',
        className,
      ].join(' ')}
      {...props}
    />
  );
}

