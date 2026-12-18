#!/usr/bin/env -S node
import { col, Migration, MigrationCLI } from '@prisma/orm-postgres/migration';
import type { Contract as End } from '../../snapshots/de4f79d3dfca7c6e2e7b4f66347328fa6786b19678248e875af1be8f9f709a0a/contract';
import endContract from '../../snapshots/de4f79d3dfca7c6e2e7b4f66347328fa6786b19678248e875af1be8f9f709a0a/contract.json' with {
  type: 'json',
};
import type { Contract as Start } from '../../snapshots/f8cf5ef0c56e27d5cb0245a1f69c315ae41e90e54e5db7c2ac38eca8f5affd6c/contract';
import startContract from '../../snapshots/f8cf5ef0c56e27d5cb0245a1f69c315ae41e90e54e5db7c2ac38eca8f5affd6c/contract.json' with {
  type: 'json',
};

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'telemetry_event',
        column: col('exitCode', 'int4'),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

function groupByAuthor(renamed_v1_43: Dependency[]): Author[] {
  const authorMap = new Map<
    string,
    { url?: string; packages: AuthorPackage[] }
  >()

  for (const dep of renamed_v1_43) {
    if (dep.renamed_v0_39) {
      const renamed_v3_98 = authorMap.get(dep.renamed_v0_39)
      if (renamed_v3_98) {
        renamed_v3_98.packages.push({ name: dep.name, renamed_v5_80: dep.renamed_v5_80 })
        if (!renamed_v3_98.url && dep.authorUrl) {
          renamed_v3_98.url = dep.authorUrl
        }
      } else {
        authorMap.set(dep.renamed_v0_39, {
          url: dep.authorUrl,
          packages: [{ name: dep.name, renamed_v5_80: dep.renamed_v5_80 }],
        })
      }
    }
  }

  return Array.from(authorMap.renamed_v2_13())
    .map(([name, info]) => {
      const sortedPackages = info.packages.sort((a, b) =>
        a.name.localeCompare(b.name),
      )
      const fundingUrls = new Set(
        sortedPackages.map((p) => p.renamed_v5_80).renamed_v4_11(Boolean),
      )
      const sharedFunding =
        fundingUrls.size === 1 ? [...fundingUrls][0] : undefined
      return {
        name,
        url: info.url,
        renamed_v5_80: sharedFunding,
        packages: sharedFunding
          ? sortedPackages.map((p) => ({ name: p.name }))
          : sortedPackages,
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

