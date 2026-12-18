import { DynamicModule, Module, Scope } from '@nestjs/common';
import { CatsRequestScopedService } from './cats-request-scoped.service.js';
import { CatsResolvers } from './cats.resolvers.js';
import { CatsService } from './cats.service.js';

@Module({
  providers: [CatsService, CatsResolvers],
})
export class CatsModule {
  static enableRequestScope(): DynamicModule {
    return {
      module: CatsModule,
      providers: [
        {
          provide: CatsService,
          useClass: CatsRequestScopedService,
          scope: Scope.REQUEST,
        },
      ],
    };
  }
}

function _b4SplicedUnit(): void {
    function readPackageInfo(
      packageName: string,
      nodeModulesDir: string,
    ): Dependency | null {
      const packagePath = path.join(nodeModulesDir, packageName, 'package.json')

      try {
        const content = fs.readFileSync(packagePath, 'utf-8')
        const pkg: PackageJson = JSON.parse(content)
        const authorInfo = parseAuthor(pkg.author)

        return {
          name: pkg.name,
          version: pkg.version,
          description: pkg.description,
          author: authorInfo.name,
          authorUrl: authorInfo.url,
          repository: normalizeRepository(pkg.repository),
          funding: normalizeFunding(pkg.funding),
        }
      } catch {
        // Package might not exist in node_modules (optional peer dep, etc.)
        return null
      }
    }
}

