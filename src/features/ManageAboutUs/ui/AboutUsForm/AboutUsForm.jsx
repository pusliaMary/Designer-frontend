import { useForm, Controller } from "react-hook-form";
import { useEffect } from "react";
import { Button } from "@/shared/ui/Button";
import { TextArea } from "@/shared/ui/TextArea";
import { UploadImage } from "@/shared/ui/UploadImage";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from "@/shared/ui/Typography";
import styles from "./AboutUsForm.module.scss";
import { zodResolver } from "@hookform/resolvers/zod";
import { aboutUsSchema } from "../../lib/aboutUsSchema";

export function AboutUsForm({ initialData, onSubmit, isLoading }) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(aboutUsSchema),
    defaultValues: {
      text_en: "",
      text_ru: "",
      images: [],
    },
  });

  const textEn = watch("text_en") || "";
  const textRu = watch("text_ru") || "";

  useEffect(() => {
    if (initialData) {
      reset({
        text_en: initialData.text_en || "",
        text_ru: initialData.text_ru || "",
        images: initialData.images || [],
      });
    }
  }, [initialData, reset]);

  const submitHandler = (data) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className={styles.textAreaForm}>
      
      <Controller
        name="images"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <Stack direction="column">
            <UploadImage
              value={field.value}
              onChange={field.onChange}
              expandWhenEmpty
              maxFiles={1}
              great
            />
            {error && (
              <Typography
                type="span"
                size="xxs"
                className={styles.errorMessage}
              >
                {error.message}
              </Typography>
            )}
          </Stack>
        )}
      />

      <Stack direction="column">
        <TextArea
          className={styles.textArea}
          label="English version"
          placeholder="Type here..."
          maxLength={900}
          value={textEn}
          {...register("text_en")}
          error={errors.text_en}
        />
        <TextArea
          className={styles.textArea}
          label="Russian version"
          placeholder="Type here..."
          maxLength={900}
          value={textRu}
          {...register("text_ru")}
          error={errors.text_ru}
        />
      </Stack>
      <Stack justify="center">
      <Button
        type="submit"
        variant="primary"
        size="sm"
        isLoading={isLoading}
      >
        Submit
      </Button>
      </Stack>
    </form>
  );
}