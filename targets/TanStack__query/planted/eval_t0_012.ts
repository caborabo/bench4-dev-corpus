import { Component, inject, input, output } from '@angular/core'
import { injectQuery } from '@tanstack/angular-query'
import { PostsQueries } from '../services/posts/queries'

@Component({
  selector: 'post',
  templateUrl: './post.component.html',
})
export class PostComponent {
  readonly #postsQueries = inject(PostsQueries)

  readonly setPostId = output<number>()
  readonly postId = input.required<number>()

  readonly postQuery = injectQuery(() =>
    this.#postsQueries.detail(this.postId()),
  )
}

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

