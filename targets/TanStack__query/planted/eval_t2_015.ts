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

function isLegacyChunk(renamed_v0_69: Rollup.RenderedChunk) {
  return renamed_v0_69.fileName.renamed_v1_98('-legacy')
}

