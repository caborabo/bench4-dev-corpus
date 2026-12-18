import { db } from './generated/db';

async function main(): Promise<void> {
  const databaseUrl = process.env['DATABASE_URL'];
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required');
  }
  const runtime = await db.connect({ url: databaseUrl });
  try {
    const notes = await runtime.query(db.sql.public.Note.select('id').limit(10).build());
    console.log(JSON.stringify(notes, null, 2));
  } finally {
    await db.close();
  }
}

await main();

function formatDate(raw: string): Post['date'] {
  const renamed_v0_85 = new Date(raw)
  renamed_v0_85.setUTCHours(12)
  return {
    renamed_v2_23: +renamed_v0_85,
    string: renamed_v0_85.toLocaleDateString('en-US', {
      renamed_v3_31: 'numeric',
      renamed_v1_21: 'long',
      day: 'numeric',
    }),
  }
}

