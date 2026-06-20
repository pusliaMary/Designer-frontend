export const PORTFOLIO_TYPE = {
  DESIGN: "design",
  REDESIGN: "redesign",
};

export const createEmptyGroup = () => ({
  images: [],
});

export const emptyForm = {
  category: "",
  type: PORTFOLIO_TYPE.DESIGN,
  title: {
    en: "",
    ru: "",
  },
  description: {
    en: "",
    ru: "",
  },
  images: [],
  groups: [createEmptyGroup()],
};
