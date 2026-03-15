export interface SlideMetadata {
  slug: string;
  title: string;
  notes?: string;
  transitionVideo?: string;
}

export const slides: SlideMetadata[] = [
  {
    slug: '01',
    title: 'Title',
    notes: 'Wait for audience to settle. Deep breath.',
  },
  {
    slug: '02',
    title: 'Opening - Relationship Advice',
    notes: 'Deliver the dating joke. Pause for laughs after "looking around?" Ask for hands.',
  },
  {
    slug: '03',
    title: 'The Conversation',
    notes: '"I have this conversation every week." Let the quote sit. This is the problem statement.',
  },
  {
    slug: '04',
    title: 'Three Ways Overview',
    notes: 'Quick overview of the three approaches. Don\'t go deep yet, just set expectations.',
  },
  {
    slug: '05',
    title: 'pulumi package add - Intro',
    notes: 'Explain the concept: one command, generates a local SDK. Stress that existing TF modules work as-is.',
  },
  {
    slug: '06',
    title: 'pulumi package add - Demo',
    notes: 'Play the pre-recorded demo. Narrate over it. Highlight autocomplete and type safety.',
  },
  {
    slug: '07',
    title: 'pulumi package add - Takeaway',
    notes: 'Your juniors know Python/TS, not HCL. This is their on-ramp.',
  },
  {
    slug: '08',
    title: 'AI Writes the Goodbye Letter - Intro',
    notes: 'Transition from coexistence to full migration. "What if you want to go all the way?"',
  },
  {
    slug: '09',
    title: 'NEO Migration - Demo',
    notes: 'Play NEO demo. Narrate the steps: code conversion, state migration. Build to the punchline.',
  },
  {
    slug: '10',
    title: 'Zero Diff Punchline',
    notes: 'PAUSE here. Let the zero diffs land. "Your production infrastructure didn\'t move. Only the tool changed."',
  },
  {
    slug: '11',
    title: 'New Hot Stuff & Outlook',
    notes: 'Quick intro to ESC (30 sec context). Then HCL as Pulumi language. Keep it forward-looking and exciting.',
  },
  {
    slug: '12',
    title: 'Closing - Call to Action',
    notes: 'Land the One Idea. Give them Monday morning action. End with the relationship callback joke.',
  },
  {
    slug: '13',
    title: 'Links & QR Code',
    notes: 'Leave this up during Q&A. Point to the links.',
  },
];

export function getSlideIndex(slug: string): number {
  return slides.findIndex((s) => s.slug === slug);
}

export function getNextSlide(slug: string): SlideMetadata | null {
  const idx = getSlideIndex(slug);
  return idx < slides.length - 1 ? slides[idx + 1] : null;
}

export function getPrevSlide(slug: string): SlideMetadata | null {
  const idx = getSlideIndex(slug);
  return idx > 0 ? slides[idx - 1] : null;
}
