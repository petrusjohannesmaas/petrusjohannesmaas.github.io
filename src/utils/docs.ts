import { getCollection, type CollectionEntry } from 'astro:content';

export type Doc = CollectionEntry<'documentation'>;

export async function getDocs(): Promise<Doc[]> {
  const docs = await getCollection('documentation');
  // Newest first. Docs with the same date keep a fixed order, by file name.
  return docs.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || (a.filePath ?? '').localeCompare(b.filePath ?? ''),
  );
}

export function readingTime(body: string | undefined): number {
  return Math.max(1, Math.ceil((body ?? '').split(/\s+/).length / 200));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function tagCounts(docs: Doc[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const doc of docs) for (const tag of doc.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
