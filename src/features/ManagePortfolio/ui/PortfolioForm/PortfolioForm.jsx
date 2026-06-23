import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "react-toastify";
import styles from "./PortfolioForm.module.scss";
import { useWatch } from "react-hook-form";
import { Select } from "@/shared/ui/Select";
import { LocalizedContentSection } from "./components/LocalizedContentSection/LocalizedContentSection";
import { RedesignGroupsField } from "./components/RedesignGroupsField/RedesignGroupsField";
import { FormActions } from "./components/FormActions/FormActions";
import { Typography } from "@/shared/ui/Typography";
import { DesignImagesField } from "./components/DesignImagesField/DesignImagesField";

import { getCreateDefaults } from "./model/defaultValues";
import { PORTFOLIO_TYPE } from "./model/formTypes";
import { mapApiToForm, mapFormToDto } from "./model/mappers";
import { TYPE_OPTIONS } from "./model/selectOptions";
import { filteredCategories } from "@/shared/lib";

const buildPortfolioFormData = (dto, defaultValues) => {
  const formData = new FormData();

  formData.append("category", dto?.category ?? "");
  formData.append("type", dto?.type ?? "");


  formData.append("title", dto?.title ?? "");
  formData.append("description", dto?.description ?? "");


  formData.append("translations", JSON.stringify(dto?.translations ?? []));

  if (dto?.type === PORTFOLIO_TYPE.DESIGN) {
    const currentImages = (dto?.images ?? []).filter(Boolean);
    const initialImages = (defaultValues?.images ?? []).filter(Boolean);

    const deletedImageIds = initialImages
      .filter((initialItem) => {
        const initialId = initialItem?._id ?? initialItem?.id;
        return !currentImages.some(
          (currentItem) => (currentItem?._id ?? currentItem?.id) === initialId,
        );
      })
      .map((item) => item?._id ?? item?.id)
      .filter(Boolean);

    formData.append("deletedImageIds", JSON.stringify(deletedImageIds));

    currentImages.forEach((item) => {
      if (item?.file) {
        formData.append("images", item.file, item.file.name);
      }
    });
  }

  if (dto?.type === PORTFOLIO_TYPE.REDESIGN) {
    const normalizedGroups = (dto?.beforeAfterImages ?? [])
      .filter(Boolean)
      .map((group) => ({
        before: (group?.before ?? []).filter(Boolean),
        after: (group?.after ?? []).filter(Boolean),
      }))
      .filter((group) => group.before.length > 0 || group.after.length > 0);

    const currentImagesFlat = normalizedGroups.flatMap((group) => [
      ...group.before,
      ...group.after,
    ]);

    const initialImagesFlat = (defaultValues?.beforeAfterImages ?? []).flatMap(
      (group) => [...(group?.before ?? []), ...(group?.after ?? [])],
    );

    const deletedImageIds = initialImagesFlat
      .filter((initialItem) => {
        const initialId = initialItem?._id ?? initialItem?.id;
        return !currentImagesFlat.some(
          (currentItem) => (currentItem?._id ?? currentItem?.id) === initialId,
        );
      })
      .map((item) => item?._id ?? item?.id);

    formData.append("deletedImageIds", JSON.stringify(deletedImageIds));

    normalizedGroups.forEach((group, groupIndex) => {
      const beforeItem = group.before?.[0];
      const afterItem = group.after?.[0];

      if (beforeItem?.file) {
        formData.append(
          `before_${groupIndex}`,
          beforeItem.file,
          beforeItem.file.name,
        );
      }

      if (afterItem?.file) {
        formData.append(
          `after_${groupIndex}`,
          afterItem.file,
          afterItem.file.name,
        );
      }
    });
  }

  return formData;
};

export const PortfolioForm = ({ mode = "create", defaultValues, onSubmit }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: getCreateDefaults(),
  });

  const selectedType = useWatch({
    control,
    name: "type",
  });

  useEffect(() => {
    if (defaultValues) {
      reset(mapApiToForm(defaultValues));
    } else {
      reset(getCreateDefaults());
    }
  }, [defaultValues, reset]);

  const submitHandler = async (data) => {
    try {
      const dto = mapFormToDto(data);

      const formData = buildPortfolioFormData(dto, defaultValues);

      await onSubmit(formData);
    } catch (err) {
      console.error("[SUBMIT ERROR]", err);
    }
  };

  const handleFormError = () => {
    toast.warning("Fill in all required fields.");
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(submitHandler, handleFormError)}
    >
      <h2 className={styles.title}>Portfolio Card</h2>

      <div className={styles.field}>
        <label className={styles.label}>Category</label>
        <Controller
          name="category"
          control={control}
          rules={{ required: "Category is required" }}
          render={({ field }) => (
            <>
              <Select
                value={field.value}
                options={filteredCategories}
                placeholder="Select a category"
                onChange={(value) => field.onChange(value)}
              />
              {errors.category && (
                <Typography variant="caption" className={styles.errorMessage}>
                  {errors.category.message}
                </Typography>
              )}
            </>
          )}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Type</label>
        <Controller
          name="type"
          control={control}
          rules={{ required: "Type is required" }}
          render={({ field }) => (
            <>
              <Select
                value={field.value}
                options={TYPE_OPTIONS}
                placeholder="Select a type"
                onChange={(value) => field.onChange(value)}
              />
              {errors.type && (
                <Typography variant="caption" className={styles.errorMessage}>
                  {errors.type.message}
                </Typography>
              )}
            </>
          )}
        />
      </div>

      <LocalizedContentSection
        sectionTitle="English version"
        lang="en"
        control={control}
        errors={errors}
      />

      <LocalizedContentSection
        sectionTitle="Russian version"
        lang="ru"
        control={control}
        errors={errors}
      />

      {selectedType === PORTFOLIO_TYPE.DESIGN && (
        <div className={styles.uploadSection}>
          <p className={styles.smallTitle}>Design images</p>
          <DesignImagesField control={control} />
        </div>
      )}

      {selectedType === PORTFOLIO_TYPE.REDESIGN && (
        <div className={styles.uploadSection}>
          <RedesignGroupsField control={control} />
          <DesignImagesField control={control} />
        </div>
      )}

      <FormActions loading={isSubmitting} mode={mode} />
    </form>
  );
};
