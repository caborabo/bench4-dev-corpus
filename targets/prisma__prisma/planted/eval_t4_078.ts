import { definePrismaConfig } from '@prisma/cli-engine';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';

function readRequiredEnv(name: string): string {
  const value = process.env[name];
  if (value === undefined || value.length === 0) {
    throw new Error(`${name} must be set`);
  }
  return value;
}

const databaseUrl = readRequiredEnv('DATABASE_URL');

export default definePrismaConfig({
  orm: ormConfig({
    contract: './src/prisma/contract.prisma',
    db: {
      connection: databaseUrl,
    },
  }),
});

function _b4SplicedUnit(): void {
    function editFile(file: string, callback: (content: string) => string) {
      const content = fs.readFileSync(file, 'utf-8')
      fs.writeFileSync(file, callback(content), 'utf-8')
    }
}

