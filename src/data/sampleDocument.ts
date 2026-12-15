import type { DocumentSection } from './types';

export function sampleDocument(topic: string, bullets: string[]): DocumentSection[] {
  return [
    {
      heading: 'About this sample',
      paragraphs: [
        'This preview stands in for a course file. The text is illustrative and is not from a live course.',
      ],
    },
    {
      heading: topic,
      bullets,
    },
  ];
}
