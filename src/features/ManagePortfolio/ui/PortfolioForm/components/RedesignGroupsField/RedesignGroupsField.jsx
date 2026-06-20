import { Controller } from "react-hook-form";
import { Button } from "@/shared/ui/Button";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from "@/shared/ui/Typography";
import { UploadImage } from "@/shared/ui/UploadImage";
import { PlusCircle, Trash2 } from "lucide-react";
import { getStyles } from "@/shared/lib";
import {
  validateGroupImages,
  isPairComplete,
  validateGroups,
} from "@/features/ManagePortfolio";
import { useRedesignGroups } from "@/features/ManagePortfolio";
import styles from "./RedesignGroupsField.module.scss";

const RedesignGroupsFieldContent = ({ field, error, isSubmitted }) => {
  const {
    groups,
    handleAddGroup,
    handleRemoveGroup,
    handleGroupImagesChange,
    handleRemoveImage,
  } = useRedesignGroups(field.value, field.onChange);

  return (
    <Stack direction="column" gap={24}>
      <Stack align="center" gap={24}>
        <Typography variant="h3">Add before/after sections</Typography>
        <Button
          type="button"
          variant="secondary"
          onClick={handleAddGroup}
          ariaLabel="Add new section"
        >
          <PlusCircle size={24} />
        </Button>
      </Stack>

      <Stack direction="column" gap={8}>
        <Typography variant="body12" className={styles.warningText}>
          *The first image in before/after section will be used as the cover.
        </Typography>
        <Typography variant="body12" className={styles.warningText}>
          **The first image is &quot;before&quot;
        </Typography>
      </Stack>

      {error && isSubmitted && (
        <Typography variant="body12" className={styles.errorMessage}>
          {error.message}
        </Typography>
      )}

      <Stack direction="column" gap={16} className={styles.groupsList}>
        {groups.map((group, index) => {
          const images = group.images || [];
          const isComplete = isPairComplete(images);
          const groupError = validateGroupImages(images);
          const hasError = groupError !== true;
          const showError = isSubmitted && hasError;

          return (
            <div key={index}>
              <Stack justify="between" align="center">
                <Typography variant="body14" weight="bold">
                  Group {index + 1}
                </Typography>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => handleRemoveGroup(index)}
                  ariaLabel="Remove group"
                >
                  <Trash2 size={18} />
                </Button>
              </Stack>

              <Stack direction="column" gap={8}>
                {images.length > 0 && (
                  <div className={styles.imagePair}>
                    {images.map((img, imgIndex) => (
                      <div key={imgIndex} className={styles.imageItem}>
                        <img
                          src={img.preview ?? URL.createObjectURL(img)}
                          alt={imgIndex === 0 ? "Before" : "After"}
                          className={styles.previewImage}
                        />
                        <Typography
                          variant="body12"
                          className={styles.imageLabel}
                        >
                          {imgIndex === 0 ? "Before" : "After"}
                        </Typography>
                        <Button
                          type="button"
                          variant="secondary"
                          size="xs"
                          onClick={() => handleRemoveImage(index, imgIndex)}
                          className={styles.removeImageBtn}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {!isComplete && (
                  <div
                    className={getStyles(
                      styles.uploadWrapper,
                      { [styles.error]: showError },
                      []
                    )}
                  >
                    <UploadImage
                      value={images}
                      onChange={(newImages) =>
                        handleGroupImagesChange(index, newImages)
                      }
                      maxFiles={2}
                      expandWhenEmpty
                    />
                    <Typography
                      variant="body12"
                      className={styles.uploadHint}
                    >
                      Drag & Drop or Choose file to upload (Max 2 files)
                    </Typography>
                  </div>
                )}

                {isComplete && (
                  <Typography
                    variant="body12"
                    className={styles.completeText}
                  >
                    Before and After images uploaded
                  </Typography>
                )}

                {showError && (
                  <Typography
                    variant="body12"
                    className={styles.errorMessage}
                  >
                    {groupError}
                  </Typography>
                )}
              </Stack>
            </div>
          );
        })}
      </Stack>
    </Stack>
  );
};

export const RedesignGroupsField = ({ control }) => {
  return (
    <Controller
      name="groups"
      control={control}
      rules={{ validate: validateGroups }}
      render={({ field, fieldState, formState }) => (
        <RedesignGroupsFieldContent
          field={field}
          error={fieldState.error}
          isSubmitted={formState.submitCount > 0}
        />
      )}
    />
  );
};