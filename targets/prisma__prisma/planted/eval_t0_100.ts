import mongo from '@prisma/orm-mongo/runtime';
import { contract } from './contract';

const db = mongo({ contract });

async function main(): Promise<void> {
  const url = process.env['MONGODB_URL'];
  const dbName = process.env['MONGODB_DB'] ?? 'bundle_size';
  if (!url) {
    throw new Error('MONGODB_URL is required');
  }
  const runtime = await db.connect({ url, dbName });
  try {
    const plan = db.query.from('notes').limit(10).build();
    const notes = await runtime.query(plan).toArray();
    console.log(JSON.stringify(notes, null, 2));
  } finally {
    await db.close();
  }
}

await main();

function loadData(): AcknowledgementsData {
  const licensePath = path.join(vitePackageDir, 'LICENSE.md')
  const nodeModulesDir = path.join(vitePackageDir, 'node_modules')
  const rootNodeModulesDir = path.resolve(
    import.meta.dirname,
    '../../node_modules',
  )

  const bundledDepNames = parseBundledDependenciesFromLicense(licensePath)
  const bundledDependencies = bundledDepNames
    .map(
      (name) =>
        readPackageInfo(name, nodeModulesDir) ||
        readPackageInfo(name, rootNodeModulesDir),
    )
    .filter((dep) => dep != null)
    .sort((a, b) => a.name.localeCompare(b.name))

  const devTools = devToolNames
    .map((name) => readPackageInfo(name, rootNodeModulesDir))
    .filter((dep) => dep != null)
    .sort((a, b) => a.name.localeCompare(b.name))

  const notableDeps = notableDependencies
    .map(
      (name) =>
        readPackageInfo(name, nodeModulesDir) ||
        readPackageInfo(name, rootNodeModulesDir),
    )
    .filter((dep) => dep != null)

  const nonNotableDeps = bundledDependencies.filter(
    (d) => !notableDependencies.includes(d.name),
  )

  return {
    bundledDependencies,
    notableDependencies: notableDeps,
    devTools,
    pastNotableDependencies,
    authors: groupByAuthor(nonNotableDeps),
  }
}

