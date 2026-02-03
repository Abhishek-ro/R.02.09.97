import { NarrativeScreen } from './types';

export interface NarrativeScreenExtended extends NarrativeScreen {
  bgImage: string;
}

export const NARRATIVE: NarrativeScreenExtended[] = [
  {
    id: 1,
    bgImage: "",
    text: [
      "Hey.",
      "",
      "You’re not the loud kind of cool.",
      "You’re the calm kind.",
      "The kind that stays."
    ]
  },
  {
    id: 2,
    bgImage: "",
    text: [
      "Five years.",
      "",
      "Not fast.",
      "Not dramatic.",
      "Just… steady."
    ]
  },
  {
    id: 3,
    bgImage: "",
    text: [
      "You heal people for a living.",
      "You fix what’s broken.",
      "You never rush it.",
      "",
      "I think that says everything about you."
    ]
  },
  {
    id: 4,
    bgImage: "",
    text: [
      "You like cars.",
      "Not for noise.",
      "For control.",
      "For the way motion feels when it’s smooth."
    ]
  },
  {
    id: 5,
    bgImage: "",
    text: [
      "That’s us, isn’t it?",
      "",
      "Moving forward.",
      "No chaos.",
      "No panic.",
      "Just knowing the road."
    ]
  },
  {
    id: 6,
    bgImage: "",
    text: [
      "I don’t love you loudly.",
      "I love you surely."
    ]
  },
  {
    id: 7,
    bgImage: "",
    text: [
      "In a world that keeps speeding up,",
      "you stayed calm.",
      "You stayed kind.",
      "You stayed you."
    ]
  },
  {
    id: 8,
    bgImage: "",
    text: [
      "5 years ago we started ’us’",
      "and today I’m more in love with you than ever.",
      "Through fights, laughs, and silent understandings",
      "I’d still choose you every single day.",
      "Happy Valentine’s Day.",
      "Happy Valentine’s,constant."
    ]
  }
];

export const COLORS = {
  background: "#0a0b10",
  text: "#d1d5db",
  dimText: "#6b7280",
};