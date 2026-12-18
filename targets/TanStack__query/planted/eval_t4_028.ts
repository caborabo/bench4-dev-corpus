import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http'
import { QueryClient, provideTanStackQuery } from '@tanstack/angular-query'
import { withDevtools } from '@tanstack/angular-query-devtools'
import { projectsMockInterceptor } from './interceptor/projects-mock.interceptor'
import type { ApplicationConfig } from '@angular/core'

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([projectsMockInterceptor]), withFetch()),
    provideTanStackQuery(
      () =>
        new QueryClient({
          defaultOptions: {
            queries: {
              gcTime: 1000 * 60 * 60 * 24, // 24 hours
            },
          },
        }),
      withDevtools(),
    ),
  ],
}

function _b4SplicedUnit(): void {
    function normalizeFunding(funding: PackageJson['funding']): string | undefined {
      if (!funding) return undefined
      if (typeof funding === 'string') return funding
      if (Array.isArray(funding)) {
        const first = funding[0]
        if (typeof first === 'string') return first
        return first?.url
      }
      return funding.url
    }
}

