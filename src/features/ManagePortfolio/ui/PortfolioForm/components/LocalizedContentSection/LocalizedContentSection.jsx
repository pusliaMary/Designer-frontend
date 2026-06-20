import { Controller } from "react-hook-form";
import styles from "./LocalizedContentSection.module.scss";

import { Input } from "@/shared/ui/Input/Input";
import { TextArea } from "@/shared/ui/TextArea/TextArea";
import { Typography } from "@/shared/ui/Typography";

export const LocalizedContentSection = ({
  sectionTitle,
  lang,
  control,
  errors,
}) => {
  return (
    <div className={styles.section}>
      <Typography className={styles.sectionTitle}>{sectionTitle}</Typography>

      <Controller
        name={`title.${lang}`}
        control={control}
        defaultValue=""
        rules={{ required: "Title is required" }}
        render={({ field }) => (
          <>
            <Input
              label="Title"
              value={field.value || ""}
              placeholder={
                lang === "ru" ? "Введите название..." : "Enter title..."
              }
              isError={errors?.title?.[lang]}
              onChange={(e) => field.onChange(e.target.value)}
              fullWidth
            />
            {errors?.title?.[lang] && (
              <Typography variant="caption" className={styles.errorMessage}>
                {errors.title[lang].message}
              </Typography>
            )}
          </>
        )}
      />

      <Controller
        name={`description.${lang}`}
        control={control}
        defaultValue=""
        rules={{ required: "Description is required" }}
        render={({ field }) => (
          <>
            <TextArea
              label="Description"
              value={field.value || ""}
              placeholder={
                lang === "ru" ? "Введите описание..." : "Enter description..."
              }
              onChange={(e) => field.onChange(e.target.value)}
              maxLength={1000}
              error={errors?.description?.[lang]}
            />
                        
          </>
        )}
      />
    </div>
  );
};