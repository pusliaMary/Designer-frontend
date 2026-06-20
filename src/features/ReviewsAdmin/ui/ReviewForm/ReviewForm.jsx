import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { reviewsZodSchema } from "@/entities/reviews";
import { Input } from "@/shared/ui/Input";
import { TextArea } from "@/shared/ui/TextArea";
import { Select } from "@/shared/ui/Select";
import { Button } from "@/shared/ui/Button";
import { Stack } from "@/shared/ui/Stack";
import styles from "./ReviewForm.module.scss";

const LANG_OPTIONS = [
  { label: "EN", value: "en" },
  { label: "RU", value: "ru" },
];

export const ReviewForm = ({ initialData, onSubmit, isLoading }) => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reviewsZodSchema),
    defaultValues: {
      text: "",
      username: "",
      lang: "en",
    },
  });

  useEffect(() => {
    reset({
      text: initialData?.text || "",
      username: initialData?.username || "",
      lang: initialData?.lang || "en",
    });
  }, [initialData, reset]);

  return (
    <Stack className={styles.reviewFormContainer}>
      <form className={styles.reviewForm} onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Username"
          placeholder="Type author name"
          {...register("username")}
          isError={!!errors.username}
          errorMessage={errors.username?.message}
        />

        <TextArea
          label="Review"
          placeholder="Type review text"
          maxLength={500}
          {...register("text")}
          error={errors.text}
        />

        <Controller
          name="lang"
          control={control}
          render={({ field }) => (
            <Select
              label="Language"
              options={LANG_OPTIONS}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <Button type="submit" variant="primary" size="sm" isLoading={isLoading}>
          Submit
        </Button>
      </form>
    </Stack>
  );
};
