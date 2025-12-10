import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { languages } from "@/constants/languages";

const locales = languages;

// Type guard para verificar se o locale é válido
function isValidLocale(locale: string): locale is typeof languages[number] {
  return locales.includes(locale as typeof languages[number]);
}

export default getRequestConfig(async ({ locale }) => {
  const lng = locale ?? "pt";

  // Verifica se é um locale válido
  if (!isValidLocale(lng)) {
    notFound();
  }

  return {
    locale: lng, // Agora TypeScript sabe que lng é um locale válido
    messages: (await import(`../../messages/${lng}.json`)).default
  };
});