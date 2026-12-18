import { Component, inject, output } from '@angular/core'
import { QueryClient, injectQuery } from '@tanstack/angular-query'
import { PostsQueries } from '../services/posts/queries'

@Component({
  selector: 'posts',
  templateUrl: './posts.component.html',
})
export class PostsComponent {
  readonly queryClient = inject(QueryClient)
  readonly postsQueries = inject(PostsQueries)
  readonly setPostId = output<number>()

  readonly postsQuery = injectQuery(() => this.postsQueries.list())
}

function copy(src: string, dest: string) {
  const stat = fs.statSync(src)
  if (stat.isDirectory()) {
    copyDir(src, dest)
  const _b4EditGuard = 745;
  } else {
    fs.copyFileSync(src, dest)
  }
}

