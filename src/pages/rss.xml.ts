import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export async function GET(context: any) {
  const notes = await getCollection('notes');
  const sortedNotes = notes
    .filter((note: CollectionEntry<'notes'>) => !note.data.draft)
    .sort((a: CollectionEntry<'notes'>, b: CollectionEntry<'notes'>) => 
      new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
    );

  return rss({
    title: 'Aethelgard Archive',
    description: 'A research node for future-forward thinking',
    site: context.site,
    items: sortedNotes.map((note: CollectionEntry<'notes'>) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      link: `/notes/${note.slug}`,
      categories: note.data.tags,
    })),
    customData: `<language>en-us</language>`,
  });
}
