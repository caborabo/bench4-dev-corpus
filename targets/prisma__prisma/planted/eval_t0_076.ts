#!/usr/bin/env -S node
import {
  col,
  fn,
  Migration,
  MigrationCLI,
  primaryKey,
} from '@prisma/orm-postgres/target/migration';

export default class M extends Migration {
  override describe() {
    return {
      from: null,
      to: 'dd254567cfa1d8d92dc84ba6b5da83fd1610db7eb85adf83da58985dda6c180b',
    };
  }

  override get operations() {
    return [
      this.createTable({
        table: 'telemetry_event',
        columns: [
          col('agent', 'text'),
          col('arch', 'text', { notNull: true }),
          col('command', 'text', { notNull: true }),
          col('databaseTarget', 'text'),
          col('extensions', 'jsonb', { notNull: true }),
          col('flags', 'jsonb', { notNull: true }),
          col('id', 'BIGSERIAL', { notNull: true }),
          col('ingestedAt', 'timestamptz', { notNull: true, default: fn('now()') }),
          col('installationId', 'text', { notNull: true }),
          col('os', 'text', { notNull: true }),
          col('packageManager', 'text'),
          col('runtimeName', 'text', { notNull: true }),
          col('runtimeVersion', 'text', { notNull: true }),
          col('tsVersion', 'text'),
          col('version', 'text', { notNull: true }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        table: 'telemetry_event',
        index: 'telemetry_event_ingestedAt_idx',
        columns: ['ingestedAt'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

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

