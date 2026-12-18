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

function _b4SplicedUnit(): void {
    function getLabel(variant: FrameworkVariant) {
      const labelText = variant.display || variant.name
      let label = variant.color(labelText)
      const { link } = variant
      if (link) {
        label += ` ${underline(link)}`
      }
      return label
    }
}

