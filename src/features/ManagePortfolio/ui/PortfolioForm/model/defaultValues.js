import { emptyForm, createEmptyGroup, PORTFOLIO_TYPE } from "./formTypes";

const normalizeImage = (item) => ({
  id: item?._id ?? item?.id ?? crypto.randomUUID(),
  _id: item?._id ?? item?.id,
  src: item?.src ?? item?.preview ?? "",
  preview: item?.src ?? item?.preview ?? "",
  file: item?.file ?? null,
});

export const getCreateDefaults = () => ({
  ...emptyForm,
  title: { ...emptyForm.title },
  description: { ...emptyForm.description },
  images: [],
  groups: [createEmptyGroup()],
});

export const getEditDefaults = (portfolio) => {
  if (!portfolio) return getCreateDefaults();

  const translations = portfolio.translations ?? [];

  const getTranslationField = (lang, field) =>
    translations.find((item) => item?.lang === lang)?.[field] ?? "";

  return {
    ...emptyForm,
    category: portfolio.category ?? emptyForm.category,
    type: portfolio.type ?? PORTFOLIO_TYPE.DESIGN,

    title: {
      en: getTranslationField("en", "title"),
      ru: getTranslationField("ru", "title"),
    },

    description: {
      en: getTranslationField("en", "description"),
      ru: getTranslationField("ru", "description"),
    },

    images:
      portfolio.type === PORTFOLIO_TYPE.DESIGN
        ? (portfolio.images ?? []).map(normalizeImage)
        : [],

    groups:
      portfolio.type === PORTFOLIO_TYPE.REDESIGN &&
      (portfolio.beforeAfterImages ?? []).length
        ? portfolio.beforeAfterImages.map((group) => {
            const beforeImage = group?.before?.[0]
              ? normalizeImage(group.before[0])
              : null;

            const afterImage = group?.after?.[0]
              ? normalizeImage(group.after[0])
              : null;

            return {
              images: [beforeImage, afterImage].filter(Boolean),
            };
          })
        : [createEmptyGroup()],
  };
};
