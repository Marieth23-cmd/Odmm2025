export const languages = ['en', 'pt', 'fr'] as const;
export type Language = typeof languages[number];