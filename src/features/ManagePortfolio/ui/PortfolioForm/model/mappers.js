import { emptyForm, PORTFOLIO_TYPE } from "./formTypes";

const normalizeCategory = (category) => {
  switch (category) {
    case "living-family-room":
      return "living-room";
    case "children-room-nursery":
      return "nursery";
    default:
      return category ?? emptyForm.category;
  }
};

const normalizeImage = (item) => {
  return {
    id: item?._id ?? item?.id ?? crypto.randomUUID(),
    _id: item?._id ?? item?.id,
    src: item?.src ?? item?.preview ?? "",
    preview: item?.src ?? item?.preview ?? "",
    file: item?.file ?? null,
  };
};

export const mapFormToDto = (formValues) => {
  const mappedImages = (formValues?.images ?? []).map((item) => {
    return {
      src: item?.src ?? item?.preview ?? "",
      _id: item?._id ?? item?.id,
      file: item?.file,
    };
  });

  const mappedGroups =
    formValues?.type === PORTFOLIO_TYPE.REDESIGN
      ? (formValues?.groups ?? []).map((group) => {
          const images = group?.images ?? [];

          return {
            before: images[0]
              ? [
                  {
                    src: images[0]?.src ?? images[0]?.preview ?? "",
                    _id: images[0]?._id ?? images[0]?.id,
                    file: images[0]?.file,
                  },
                ]
              : [],
            after: images[1]
              ? [
                  {
                    src: images[1]?.src ?? images[1]?.preview ?? "",
                    _id: images[1]?._id ?? images[1]?.id,
                    file: images[1]?.file,
                  },
                ]
              : [],
          };
        })
      : [];

  const titleEn = formValues?.title?.en ?? emptyForm.title.en;
  const titleRu = formValues?.title?.ru ?? emptyForm.title.ru;
  const descriptionEn = formValues?.description?.en ?? emptyForm.description.en;
  const descriptionRu = formValues?.description?.ru ?? emptyForm.description.ru;

  return {
    category: normalizeCategory(formValues?.category),
    type: formValues?.type ?? PORTFOLIO_TYPE.DESIGN,

    title: titleEn.trim() || titleRu.trim() || "",
    description: descriptionEn.trim() || descriptionRu.trim() || "",

    translations: [
      {
        lang: "en",
        title: titleEn,
        description: descriptionEn,
      },
      {
        lang: "ru",
        title: titleRu,
        description: descriptionRu,
      },
    ].filter(
      (item) => (item?.title ?? "").trim() || (item?.description ?? "").trim(),
    ),

    images: mappedImages,
    beforeAfterImages: mappedGroups,
  };
};

export const mapApiToForm = (apiData) => {
  const translations = apiData?.translations ?? [];

  const getTranslation = (lang) =>
    translations.find((item) => item?.lang === lang) ?? null;

  const enTranslation = getTranslation("en");
  const ruTranslation = getTranslation("ru");

  const mappedImages = (apiData?.images ?? []).map((img) =>
    normalizeImage(img),
  );

  const mappedGroupsFromBeforeAfter = (apiData?.beforeAfterImages ?? []).length
    ? apiData.beforeAfterImages.map((group) => {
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
    : [];

  const mappedGroupsFromImages =
    apiData?.type === PORTFOLIO_TYPE.REDESIGN &&
    !(apiData?.beforeAfterImages ?? []).length &&
    (apiData?.images ?? []).length
      ? (() => {
          const normalized = (apiData.images ?? []).map((img) =>
            normalizeImage(img),
          );

          const groups = [];

          for (let i = 0; i < normalized.length; i += 2) {
            groups.push({
              images: [normalized[i], normalized[i + 1]].filter(Boolean),
            });
          }

          return groups.length ? groups : [{ images: [] }];
        })()
      : [];

  const mappedGroups = mappedGroupsFromBeforeAfter.length
    ? mappedGroupsFromBeforeAfter
    : mappedGroupsFromImages.length
      ? mappedGroupsFromImages
      : [{ images: [] }];

  return {
    ...emptyForm,
    category: normalizeCategory(apiData?.category),
    type: apiData?.type ?? PORTFOLIO_TYPE.DESIGN,

    title: {
      en: enTranslation?.title ?? apiData?.title ?? "",
      ru: ruTranslation?.title ?? apiData?.title ?? "",
    },

    description: {
      en: enTranslation?.description ?? apiData?.description ?? "",
      ru: ruTranslation?.description ?? apiData?.description ?? "",
    },

    images: apiData?.type === PORTFOLIO_TYPE.DESIGN ? mappedImages : [],
    groups:
      apiData?.type === PORTFOLIO_TYPE.REDESIGN
        ? mappedGroups
        : [{ images: [] }],
  };
};