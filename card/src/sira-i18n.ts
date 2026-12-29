/** Labels of the Halaqa Sira card that differ from those of the Anbiya card. */
import { abt, langOf, type AnbiyaKey } from "./anbiya-i18n";

const STRINGS = {
  en: {
    description: "Read the life of the Prophet Muhammad ﷺ by Ibn Kathir, episode by episode.",
    title: "Life of the Prophet ﷺ",
    no_learner:
      "You do not follow this module yet: add a « Sira » device in the integration settings.",
    unavailable: "The text could not be read.",
    error: "Could not load the text.",
  },
  fr: {
    description: "Lire la vie du Prophète Muhammad ﷺ par Ibn Kathir, épisode par épisode.",
    title: "Vie du Prophète ﷺ",
    no_learner:
      "Vous ne suivez pas encore ce module : ajoutez un équipement « Sira » dans les paramètres de l'intégration.",
    unavailable: "Le texte n'a pas pu être lu.",
    error: "Impossible de charger le texte.",
  },
  id: {
    description: "Membaca riwayat hidup Nabi Muhammad ﷺ karya Ibnu Katsir, episode demi episode.",
    title: "Riwayat hidup Nabi ﷺ",
    no_learner:
      "Anda belum mengikuti modul ini: tambahkan perangkat « Sira » di pengaturan integrasi.",
    unavailable: "Teks tidak dapat dibaca.",
    error: "Teks tidak dapat dimuat.",
  },
  ar: {
    description: "قراءة سيرة النبي محمد ﷺ لابن كثير، حلقة حلقة.",
    title: "سيرة النبي ﷺ",
    no_learner: "لا تتابع هذه الوحدة بعد: أضف جهاز « Sira » من إعدادات التكامل.",
    unavailable: "تعذرت قراءة النص.",
    error: "تعذر تحميل النص.",
  },
} as const;

export function sirat(
  code: string | undefined,
  key: AnbiyaKey,
  vars: Record<string, string | number> = {},
): string {
  const own: Partial<Record<AnbiyaKey, string>> = STRINGS[langOf(code)];
  return own[key] ?? abt(code, key, vars);
}
