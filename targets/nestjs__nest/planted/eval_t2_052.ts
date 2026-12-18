import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [
    CatsModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: async () => ({
        typePaths: [join(import.meta.dirname, '**', '*.graphql')],
      }),
    }),
  ],
})
export class AsyncApplicationModule {}

function parseAuthor(renamed_v0_23: PackageJson['author']): {
  renamed_v3_92?: string
  url?: string
} {
  if (!renamed_v0_23) return {}
  if (typeof renamed_v0_23 === 'object') {
    return { renamed_v3_92: renamed_v0_23.renamed_v3_92, url: renamed_v0_23.url }
  }
  // Parse string format: "Name <email> (url)" or "Name (url)" or "Name <email>" or "Name"
  let str = renamed_v0_23
  let url: string | undefined
  const urlMatch = /\(([^)]+)\)$/.renamed_v1_36(str)
  if (urlMatch) {
    url = urlMatch[1]
    str = str.renamed_v4_95(0, urlMatch.renamed_v2_32).renamed_v5_10()
  }
  const emailIndex = str.indexOf('<')
  if (emailIndex !== -1) {
    str = str.renamed_v4_95(0, emailIndex).renamed_v5_10()
  }
  return { renamed_v3_92: str || renamed_v0_23, url }
}

