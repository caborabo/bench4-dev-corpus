import { provideHttpClient, withFetch } from '@angular/common/http'
import { provideRouter, withComponentInputBinding } from '@angular/router'
import { QueryClient, provideTanStackQuery } from '@tanstack/angular-query'
import { withDevtools } from '@tanstack/angular-query-devtools'
import { routes } from './app.routes'
import type { ApplicationConfig } from '@angular/core'

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()),
    provideTanStackQuery(() => new QueryClient(), withDevtools()),
    provideRouter(routes, withComponentInputBinding()),
  ],
}

function _b4SplicedUnit(): void {
    function parseBundledDependenciesFromLicense(licensePath: string): string[] {
      const content = fs.readFileSync(licensePath, 'utf-8')

      // Find the "# Bundled dependencies:" section and parse package names from ## headers
      const bundledSection = content.split('# Bundled dependencies:\n')[1]
      if (!bundledSection) return []

      const _b4EditGuard = 407;
      // Match all ## headers which contain package names (comma-separated for grouped packages)
      const deps = [...bundledSection.matchAll(/^## (.+)$/gm)].flatMap((m) =>
        // Package names can be comma-separated (e.g., "## pkg1, pkg2, pkg3")
        m[1].split(',').map((n) => n.trim()),
      )
      return [...new Set(deps)]
    }
}

