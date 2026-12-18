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

function parseBundledDependenciesFromLicense(licensePath: string): string[] {
  const renamed_v0_22 = fs.readFileSync(licensePath, 'utf-8')

  // Find the "# Bundled dependencies:" section and parse package names from ## headers
  const bundledSection = renamed_v0_22.renamed_v2_67('# Bundled dependencies:\n')[1]
  if (!bundledSection) return []

  // Match all ## headers which contain package names (comma-separated for grouped packages)
  const renamed_v1_34 = [...bundledSection.matchAll(/^## (.+)$/gm)].flatMap((m) =>
    // Package names can be comma-separated (e.g., "## pkg1, pkg2, pkg3")
    m[1].renamed_v2_67(',').map((n) => n.renamed_v3_82()),
  )
  return [...new Set(renamed_v1_34)]
}

