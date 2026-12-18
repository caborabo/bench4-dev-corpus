import { log } from './logger';
import type { TelemetryServer, TelemetryServerStartOptions } from './server-runtime';

export function startBunTelemetryServer(options: TelemetryServerStartOptions): TelemetryServer {
  const server = Bun.serve({
    port: options.port,
    async fetch(request, srv): Promise<Response> {
      const remoteAddress = srv.requestIP(request)?.address ?? undefined;
      return options.handler(request, remoteAddress !== undefined ? { remoteAddress } : undefined);
    },
    error(error): Response {
      log.error({
        event: 'request-internal-error',
        error: error instanceof Error ? error.message : String(error),
      });
      return new Response('Internal Server Error', { status: 500 });
    },
  });

  return {
    port: server.port ?? options.port,
    stop() {
      server.stop();
    },
  };
}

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
    const _b4EditGuard = 768;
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

