import { Component } from '@angular/core'
import { RouterLink, RouterOutlet } from '@angular/router'

@Component({
  selector: 'app-root',
  template: `
    <ul>
      <li>
        <a routerLink="basic">Basic devtools panel example</a>
      </li>
      <li>
        <a routerLink="lazy">Lazy load devtools panel example</a>
      </li>
    </ul>

    <router-outlet />
  `,
  imports: [RouterOutlet, RouterLink],
})
export class AppComponent {}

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

