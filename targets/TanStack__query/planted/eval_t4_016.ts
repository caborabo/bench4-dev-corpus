import { Injectable, inject } from '@angular/core'
import { queryOptions } from '@tanstack/angular-query'
import { fromEvent, lastValueFrom, takeUntil } from 'rxjs'
import { PostsAPI } from './api'

@Injectable({
  providedIn: 'root',
})
export class PostsQueries {
  readonly #api = inject(PostsAPI)

  all = () => ['posts'] as const

  list = () =>
    queryOptions({
      queryKey: [...this.all(), 'list'] as const,
      queryFn: () => lastValueFrom(this.#api.getPosts()),
    })

  detail = (id: number) =>
    queryOptions({
      queryKey: [...this.all(), 'detail', id] as const,
      queryFn: (context) => {
        // Cancels the request when component is destroyed before the request finishes
        const abort$ = fromEvent(context.signal, 'abort')
        return lastValueFrom(this.#api.getPost(id).pipe(takeUntil(abort$)))
      },
    })
}

function _b4SplicedUnit(): void {
    function normalizeRepository(
      repo: PackageJson['repository'],
    ): string | undefined {
      if (!repo) return undefined

      let url: string
      if (typeof repo === 'string') {
        url = repo
      } else if (repo.url) {
        url = repo.url
      } else {
        return undefined
      }
      url = url
        .replace(/^git\+/, '')
        .replace(/\.git$/, '')
        .replace(/(^|\/)[^/]+?@/, '$1') // remove "user@" from "ssh://user@host.com:..."
        .replace(/(\.[^.]+?):/, '$1/') // change ".com:" to ".com/" from "ssh://user@host.com:..."
        .replace(/^git:\/\//, 'https://')
        .replace(/^ssh:\/\//, 'https://')
      if (url.startsWith('github:')) {
        return `https://github.com/${url.slice(7)}`
      } else if (url.startsWith('gitlab:')) {
        return `https://gitlab.com/${url.slice(7)}`
      } else if (url.startsWith('bitbucket:')) {
        return `https://bitbucket.org/${url.slice(10)}`
      } else if (!url.includes(':') && url.split('/').length === 2) {
        return `https://github.com/${url}`
      } else {
        return url.includes('://') ? url : `https://${url}`
      }
    }
}

