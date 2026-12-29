import type { Locale } from "./site";

/**
 * Fill in verified, public business details here.
 * Empty fields are hidden automatically; no placeholder values are published.
 * Use strings for registration numbers (including any leading zeros).
 * Do not put passport details, residential addresses or private bank data here.
 */
export const requisites = {
  legalName: { ru: "Морозюк Даниил Павлович", en: "Moroziuk Daniil" }, // Full registered name of the entrepreneur
  inn: "612203412856", // Taxpayer identification number (ИНН)
  ogrnip: "326619600291522", // State registration number (ОГРНИП)
  registrationAuthority: {
    ru:
      "Межрайонная инспекция Федеральной\n" +
      "налоговой службы № 12 по Ростовской\n" +
      "области",
    en:
      "Interdistrict Inspectorate of the Federal\n" +
      "Tax Service No. 12 for the Rostov\n" +
      "Region",
  }, // Registering authority
  registrationDate: "2026-12-04", // Date as YYYY-MM-DD (optional)
  businessEmail: "", // Public business email (optional)
};

export const requisitesCopy = {
  ru: {
    title: "Реквизиты",
    description:
      "Регистрационные данные и деловые контакты KISS Enterprise Solutions.",
    legalName: "Полное наименование ИП",
    inn: "ИНН",
    ogrnip: "ОГРНИП",
    authority: "Регистрирующий орган",
    date: "Дата регистрации",
    email: "Электронная почта",
    back: "На главную",
    contact: "Связаться с нами",
    empty: "Чтобы уточнить реквизиты, свяжитесь с нами.",
    check: "Проверить контрагента в ФНС",
    language: "English",
  },
  en: {
    title: "Business details",
    description:
      "Registration information and business contact details for KISS Enterprise Solutions.",
    legalName: "Registered entrepreneur name",
    inn: "Taxpayer ID (INN)",
    ogrnip: "State registration number (OGRNIP)",
    authority: "Registering authority",
    date: "Registration date",
    email: "Business email",
    back: "Back to home",
    contact: "Contact us",
    empty: "Please contact us to request business details.",
    check: "Verify registration with the Federal Tax Service",
    language: "Русский",
  },
};

export function requisitesPath(locale: Locale) {
  return locale === "ru" ? "/requisites/" : "/en/requisites/";
}

export function getRequisiteRows(locale: Locale) {
  const labels = requisitesCopy[locale];
  const localized = (value: Record<Locale, string>) =>
    value[locale].trim() || value.ru.trim() || value.en.trim();
  return [
    {
      key: "legalName",
      label: labels.legalName,
      value: localized(requisites.legalName),
    },
    { key: "inn", label: labels.inn, value: requisites.inn.trim() },
    { key: "ogrnip", label: labels.ogrnip, value: requisites.ogrnip.trim() },
    {
      key: "authority",
      label: labels.authority,
      value: localized(requisites.registrationAuthority),
    },
    {
      key: "date",
      label: labels.date,
      value: requisites.registrationDate.trim(),
    },
    {
      key: "email",
      label: labels.email,
      value: requisites.businessEmail.trim(),
    },
  ].filter((field) => field.value !== "");
}
