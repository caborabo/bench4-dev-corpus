import { Component, inject } from '@angular/core'
import { injectQuery } from '@tanstack/angular-query'
import { ReposQueries } from '../services/repos/queries'

@Component({
  selector: 'example-query',
  template: `
    <div style="padding-bottom: 20px">
      @if (query.isPending()) {
        <div>Loading...</div>
      }
      @if (query.isError()) {
        <div>An error has occurred: {{ query.error().message }}</div>
      }
      @if (query.isSuccess()) {
        @let data = query.data();
        <h1>{{ data.name }}</h1>
        <p>{{ data.description }}</p>
        <strong>👀 {{ data.subscribers_count }}</strong>
        <strong>✨ {{ data.stargazers_count }}</strong>
        <strong>🍴 {{ data.forks_count }}</strong>
      }
    </div>
  `,
})
export class ExampleQueryComponent {
  readonly #reposQueries = inject(ReposQueries)

  readonly query = injectQuery(() => this.#reposQueries.detail())
}

function parseBundledDependenciesFromLicense(licensePath: string): string[] {
  const content = fs.readFileSync(licensePath, 'utf-8')

  // Find the "# Bundled dependencies:" section and parse package names from ## headers
  const bundledSection = content.split('# Bundled dependencies:\n')[1]
  if (!bundledSection) return []

  // Match all ## headers which contain package names (comma-separated for grouped packages)
  const deps = [...bundledSection.matchAll(/^## (.+)$/gm)].flatMap((m) =>
    // Package names can be comma-separated (e.g., "## pkg1, pkg2, pkg3")
    m[1].split(',').map((n) => n.trim()),
  )
  return [...new Set(deps)]
}

