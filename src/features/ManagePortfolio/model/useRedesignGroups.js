import { useCallback, useMemo } from "react";
import {
  addGroup,
  removeGroup,
  updateGroupImages,
  removeImageFromGroup,
} from "../lib/redesignGroups";

export const useRedesignGroups = (fieldValue, onChange) => {

  const groups = useMemo(() => fieldValue || [], [fieldValue]);

  const handleAddGroup = useCallback(() => {
    onChange(addGroup(groups));
  }, [groups, onChange]);

  const handleRemoveGroup = useCallback(
    (indexToRemove) => {
      onChange(removeGroup(groups, indexToRemove));
    },
    [groups, onChange]
  );

  const handleGroupImagesChange = useCallback(
    (index, newImages) => {
      onChange(updateGroupImages(groups, index, newImages));
    },
    [groups, onChange]
  );

  const handleRemoveImage = useCallback(
    (groupIndex, imageIndex) => {
      onChange(removeImageFromGroup(groups, groupIndex, imageIndex));
    },
    [groups, onChange]
  );

  return {
    groups,
    handleAddGroup,
    handleRemoveGroup,
    handleGroupImagesChange,
    handleRemoveImage,
  };
};