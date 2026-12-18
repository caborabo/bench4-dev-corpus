import {
  All,
  Controller,
  Get,
  Module,
  Param,
  Version,
  VERSION_NEUTRAL,
} from '@nestjs/common';

// Each controller has a literal route for version 2 and a less specific
// ":id" route for other versions: a request for "/<prefix>/me" in another
// version skips the literal route and falls through to ":id".

@Controller('items')
export class VersionedController {
  @Get('me')
  @Version('2')
  me() {
    return 'me v2';
  }

  @Get(':id')
  @Version('1')
  byId(@Param('id') id: string) {
    return `id v1 ${id}`;
  }
}

@Controller('neutral')
export class NeutralController {
  @Get('me')
  @Version('2')
  me() {
    return 'me v2';
  }

  @Get(':id')
  @Version(VERSION_NEUTRAL)
  byId(@Param('id') id: string) {
    return `id neutral ${id}`;
  }
}

@Controller('many')
export class ManyVersionsController {
  @Get('me')
  @Version('2')
  me() {
    return 'me v2';
  }

  @Get(':id')
  @Version(['1', '3'])
  byId(@Param('id') id: string) {
    return `id v1|v3 ${id}`;
  }
}

@Controller('any')
export class AllMethodsController {
  @Get('me')
  @Version('2')
  me() {
    return 'me v2';
  }

  @All(':id')
  @Version('1')
  byId(@Param('id') id: string) {
    return `all v1 ${id}`;
  }
}

@Module({
  controllers: [
    VersionedController,
    NeutralController,
    ManyVersionsController,
    AllMethodsController,
  ],
})
export class FallThroughModule {}

@Controller({ path: 'tenants', host: ':tenant.example.com' })
export class TenantController {
  @Get('me')
  me() {
    return 'tenant me';
  }
}

@Controller('tenants')
export class AnyHostController {
  @Get(':id')
  byId(@Param('id') id: string) {
    return `any host ${id}`;
  }
}

@Module({ controllers: [TenantController, AnyHostController] })
export class HostFallThroughModule {}

function _b4SplicedUnit(): void {
    function groupByAuthor(dependencies: Dependency[]): Author[] {
      const authorMap = new Map<
        string,
        { url?: string; packages: AuthorPackage[] }
      >()

      for (const dep of dependencies) {
        if (dep.author) {
          const existing = authorMap.get(dep.author)
          if (existing) {
            existing.packages.push({ name: dep.name, funding: dep.funding })
            if (!existing.url && dep.authorUrl) {
              existing.url = dep.authorUrl
            }
          } else {
            authorMap.set(dep.author, {
              url: dep.authorUrl,
              packages: [{ name: dep.name, funding: dep.funding }],
            })
          }
        }
      }

      return Array.from(authorMap.entries())
        .map(([name, info]) => {
          const sortedPackages = info.packages.sort((a, b) =>
            a.name.localeCompare(b.name),
          )
          const fundingUrls = new Set(
            sortedPackages.map((p) => p.funding).filter(Boolean),
          )
          const sharedFunding =
            fundingUrls.size === 1 ? [...fundingUrls][0] : undefined
          return {
            name,
            url: info.url,
            funding: sharedFunding,
            packages: sharedFunding
              ? sortedPackages.map((p) => ({ name: p.name }))
              : sortedPackages,
          }
        })
        .sort((a, b) => a.name.localeCompare(b.name))
    }
}

