export const INTERESTS = [
  "Technology",
  "Gaming",
  "Music",
  "Travel",
  "Movies",
  "Business",
  "Art",
  "Fitness",
  "Food",
  "Science",
  "Books",
  "Random",
] as const;

export const LANGUAGES: Array<{ value: string; label: string }> = [
  { value: "any", label: "Any language" },
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "pt", label: "Portuguese" },
  { value: "hi", label: "Hindi" },
  { value: "ar", label: "Arabic" },
  { value: "ja", label: "Japanese" },
];

export const MAX_INTERESTS = 10;

// ── Match filters ────────────────────────────────────────────

export type Gender = "any" | "female" | "male" | "nonbinary";

export const GENDERS: Array<{ value: Gender; label: string }> = [
  { value: "female", label: "Woman" },
  { value: "male", label: "Man" },
  { value: "nonbinary", label: "Non-binary" },
  { value: "any", label: "Prefer not to say" },
];

export const MATCH_GENDERS: Array<{ value: Gender; label: string }> = [
  { value: "any", label: "Anyone" },
  { value: "female", label: "Women" },
  { value: "male", label: "Men" },
  { value: "nonbinary", label: "Non-binary" },
];

export const TOPICS: Array<{ value: string; label: string }> = [
  { value: "any", label: "Any topic" },
  { value: "chatting", label: "Just chatting" },
  { value: "gaming", label: "Gaming" },
  { value: "music", label: "Music" },
  { value: "movies", label: "Movies & TV" },
  { value: "technology", label: "Technology" },
  { value: "sports", label: "Sports" },
  { value: "travel", label: "Travel" },
  { value: "food", label: "Food" },
  { value: "fitness", label: "Fitness" },
  { value: "study", label: "Study & work" },
  { value: "deep", label: "Deep talks" },
];

export const COUNTRIES: Array<{ value: string; label: string }> = [
  { value: "any", label: "Anywhere" },
  { value: "IN", label: "India" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "ES", label: "Spain" },
  { value: "IT", label: "Italy" },
  { value: "NL", label: "Netherlands" },
  { value: "PL", label: "Poland" },
  { value: "SE", label: "Sweden" },
  { value: "BR", label: "Brazil" },
  { value: "MX", label: "Mexico" },
  { value: "NG", label: "Nigeria" },
  { value: "ZA", label: "South Africa" },
  { value: "EG", label: "Egypt" },
  { value: "PK", label: "Pakistan" },
  { value: "BD", label: "Bangladesh" },
  { value: "PH", label: "Philippines" },
  { value: "ID", label: "Indonesia" },
  { value: "JP", label: "Japan" },
  { value: "KR", label: "South Korea" },
  { value: "CN", label: "China" },
  { value: "RU", label: "Russia" },
  { value: "TR", label: "Turkey" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "SA", label: "Saudi Arabia" },
];

export const MIN_AGE = 18;
export const MAX_AGE = 99;

export const AGES: number[] = Array.from(
  { length: MAX_AGE - MIN_AGE + 1 },
  (_, i) => MIN_AGE + i,
);
