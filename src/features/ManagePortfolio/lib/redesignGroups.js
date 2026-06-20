export const validateGroupImages = (images) => {
  if (!images || images.length === 0) {
    return "Please upload both Before and After images";
  }

  if (images.length === 1) {
    return "Please upload both Before and After images";
  }

  if (images.length > 2) {
    return "Maximum 2 images per group (Before & After)";
  }

  return true;
};

export const isPairComplete = (images) => images?.length === 2;

export const validateGroups = (groups) => {
  if (!groups || groups.length === 0) {
    return "At least one group is required";
  }

  for (let i = 0; i < groups.length; i++) {
    const validationResult = validateGroupImages(groups[i]?.images);

    if (validationResult !== true) {
      return `Group ${i + 1}: ${validationResult}`;
    }
  }

  return true;
};

export const addGroup = (groups) => [...groups, { images: [] }];

export const removeGroup = (groups, indexToRemove) => 
  groups.filter((_, i) => i !== indexToRemove);

export const updateGroupImages = (groups, index, newImages) => {
  const newGroups = [...groups];
  newGroups[index] = {
    ...newGroups[index],
    images: newImages,
  };
  return newGroups;
};

export const removeImageFromGroup = (groups, groupIndex, imageIndex) => {
  const group = groups[groupIndex];
  const newImages = group.images.filter((_, i) => i !== imageIndex);
  return updateGroupImages(groups, groupIndex, newImages);
};