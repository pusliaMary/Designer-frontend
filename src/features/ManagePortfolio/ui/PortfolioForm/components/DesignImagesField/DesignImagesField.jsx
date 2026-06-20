import { Controller } from "react-hook-form";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from "@/shared/ui/Typography";
import { UploadImage } from "@/shared/ui/UploadImage";
import styles from "./DesignImagesField.module.scss";

export const DesignImagesField = ({ control }) => {
  return (
    <Controller
      name="images"
      control={control}
      rules={{
        validate: (value) => {
          if (!value || value.length === 0) {
            return "At least one image is required";
          }

          if (value.length > 10) {
            return "Maximum 10 images allowed";
          }

          return true;
        },
      }}
      render={({ field, fieldState, formState }) => {
        const handleChange = (value) => {
          field.onChange(value);
        };

        const showError =
          ((formState.submitCount > 0) || fieldState.isTouched) &&
          !!fieldState.error;

        return (
          <Stack direction="column" gap={8}>
            <div className={showError ? styles.uploadError : ""}>
              <UploadImage
                value={field.value || []}
                onChange={handleChange}
                expandWhenEmpty
                maxFiles={10}
              />
            </div>

            {field.value && field.value.length > 0 && (
              <Typography variant="caption" className={styles.imageCounter}>
                {field.value.length} / 10 images uploaded
              </Typography>
            )}

            {showError && (
              <Typography variant="caption" className={styles.errorMessage}>
                {fieldState.error.message}
              </Typography>
            )}
          </Stack>
        );
      }}
    />
  );
};