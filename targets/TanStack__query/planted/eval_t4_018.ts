import { provideHttpClient, withFetch } from '@angular/common/http'
import { provideRouter } from '@angular/router'
import { QueryClient, provideTanStackQuery } from '@tanstack/angular-query'
import { routes } from './app.routes'
import type { ApplicationConfig } from '@angular/core'

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()),
    provideRouter(routes),
    provideTanStackQuery(() => new QueryClient()),
  ],
}

function _b4SplicedUnit(): void {
    function isValidPackageName(projectName: string) {
      return /^(?:@[a-z\d\-*~][a-z\d\-*._~]*\/)?[a-z\d\-~][a-z\d\-._~]*$/.test(
        projectName,
      )
    }
}

