export interface HofEvent {
  slug: string;             // Wird zur URL, z. B. /events/schleppertreff-2026
  title: string;
  date: string;             // Frei formatierbar, z. B. "Sommer 2026" oder "14.06.2026"
  tag: string;
  shortDescription: string; // Kurzer Teaser für die Übersichtsseite
  description: string;      // Ausführlicher Text für die Event-Seite
  cloudinaryFolder: string; // Exakter Ordnerpfad in Cloudinary
  coverPublicId?: string;   // Optional: festes Titelbild, sonst wird automatisch das 1. Ordnerbild genommen
}

export const events: HofEvent[] = [
  {
    slug: "schleppertreff-2026",
    title: "Traktor und Oldtimertreffen 2026",
    date: "2026",
    tag: "Oldtimer & Gemeinschaft",
    shortDescription: "Historische Traktoren, Benzingespräche und gemütliches Beisammensein auf dem Talbachhof.",
    description:
      "Auch 2026 kamen wieder zahlreiche Oldtimer-Freunde und Besucher auf dem Talbachhof zusammen. Hier findest du die schönsten Eindrücke des Tages.",
    cloudinaryFolder: "Talbachhof/Events/Schleppertreff26",
  },
  {
    slug: "schleppertreff-2025",
    title: "Traktor und Oldtimertreffen 2025",
    date: "2025",
    tag: "Rückblick",
    shortDescription: "Ein voller Erfolg mit vielen liebevoll gepflegten Schleppern und tollem Wetter.",
    description:
      "Unser Schleppertreff 2025 war ein echtes Highlight – mit beeindruckenden Maschinen, guter Stimmung und tollen Gesprächen.",
    cloudinaryFolder: "Talbachhof/Events/Schleppertreff25",
  },
  {
    slug: "honigschleudern",
    title: "Honigschleudern",
    date: "Saisonal",
    tag: "Bienen & Natur",
    shortDescription: "Vom Bienenstock ins Glas – ein spannender Einblick in die Arbeit unserer Bienen.",
    description:
      "Beim Honigschleudern konnten Groß und Klein hautnah miterleben, wie aus den Waben frischer, regionaler Honig gewonnen wird.",
    cloudinaryFolder: "Talbachhof/Events/Honigschleudern",
  },
  {
    slug: "kindergartenbesuch",
    title: "Kita zu Besuch auf dem Talbachhof",
    date: "Regelmäßig",
    tag: "Für Kinder",
    shortDescription: "Neugierige Blicke, Tiere aus nächster Nähe erleben und Natur spielerisch entdecken.",
    description:
      `Am Dienstag, 28.04.2026, durften die Kinder der gesamten Kita Kuckuckshaus einen ganz besonderen Vormittag erleben.
      Ausgestattet mit guter Laune, Neugier und einer ordentlichen Portion Entdeckergeist machten sie sich auf den Weg zum Talbachhof, um unsere Tiere hautnah zu erleben.`,
    cloudinaryFolder: "Talbachhof/Events/Kindergartenbesuch",
  },
];