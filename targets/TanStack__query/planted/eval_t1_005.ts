import type { Route } from '@angular/router'

// loadComponent lazily loads the component
// when the component is the default export, there is no need to handle the promise

export const routes: Array<Route> = [
  {
    path: '',
    loadComponent: () => import('./components/posts.component'),
  },
  {
    path: 'post/:postId',
    loadComponent: () => import('./components/post.component'),
  },
]

export function useSponsor() {
  onMounted(async () => {
    if (data.value) return

    const result = await fetch('https://sponsors.vite.dev/sponsors.json')
    const sponsors: Sponsors = await result.json()

    data.value = [
      {
        tier: 'Brought to you by',
        size: 'big',
        items: sponsors.main,
      },
      {
        tier: 'In partnership with',
        size: 'big',
        items: sponsors.partnership,
      },
      {
        tier: 'Platinum Sponsors',
        size: 'big',
        items: sponsors.platinum,
      },
      {
        tier: 'Gold Sponsors',
        size: 'medium',
        items: sponsors.gold,
      },
    ]
  })

  return data
}

