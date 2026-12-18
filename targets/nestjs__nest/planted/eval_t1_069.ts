import {
  ArgumentsHost,
  Catch,
  Controller,
  ExceptionFilter,
  Get,
  MiddlewareConsumer,
  Module,
  NestModule,
  Param,
} from '@nestjs/common';
import { markMiddleware } from '../adapters.js';

@Controller('items')
export class ItemsController {
  @Get(':id')
  byId(@Param('id') id: string) {
    return { length: id.length };
  }
}

@Controller('files')
export class FilesController {
  @Get(':id')
  byId(@Param('id') id: string) {
    return { length: id.length };
  }

  @Get('*')
  catchAll() {
    return 'catch-all';
  }
}

@Controller('cats')
export class CatsController {
  @Get()
  list() {
    return 'cats';
  }
}

@Controller('admin')
export class AdminCatchAllController {
  @Get('*')
  catchAll() {
    return 'admin catch-all';
  }
}

@Module({
  controllers: [
    ItemsController,
    FilesController,
    CatsController,
    AdminCatchAllController,
  ],
})
export class NodeSpecificsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(markMiddleware).forRoutes('cats', AdminCatchAllController);
  }
}

/**
 * Catches everything, to show that the 414 goes through Nest's exception
 * handling like any other error.
 */
@Catch()
export class CatchEverythingFilter implements ExceptionFilter {
  catch(error: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    const raw = response.raw ?? response;
    // A client error reaches filters as an HttpException
    const status = error.getStatus?.() ?? error.statusCode ?? 500;
    raw.writeHead(status, { 'Content-Type': 'application/json' });
    raw.end(JSON.stringify({ filtered: true, status }));
  }
}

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

