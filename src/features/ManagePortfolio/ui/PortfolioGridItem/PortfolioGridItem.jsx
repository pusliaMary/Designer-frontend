import { Trash2, Pencil } from "lucide-react";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from "@/shared/ui/Typography";
import styles from "./PortfolioGridItem.module.scss";

export const PortfolioGridItem = ({ card, onEdit, onDelete }) => {
  const getTranslationField = (lang, field) =>
    card.translations?.find((item) => item.lang === lang)?.[field] ?? "";

  const previewSrc =
    card.preview ||
    card.cover?.src ||
    card.images?.[0]?.src ||
    card.images?.[0] ||
    card.beforeAfterImages?.[0]?.after?.[0]?.src ||
    null;

  const title =
    getTranslationField("en", "title") ||
    getTranslationField("ru", "title") ||
    card.adminTitle ||
    card.title ||
    "Untitled project";

  const handleEdit = () => {
    onEdit?.(card);
  };

  const handleDelete = () => {
    onDelete?.(card.id ?? card._id);
  };

  return (
    <div className={styles.card}>
      {previewSrc ? (
        <img src={previewSrc} alt={title} className={styles.image} />
      ) : (
        <div className={styles.image} aria-hidden="true" />
      )}

      <Stack
        className={styles.overlay}
        direction="row"
        align="center"
        justify="between"
      >
        <div className={styles.titleWrap}>
          <Typography className={styles.title}>{title}</Typography>
        </div>

        <Stack
          className={styles.actions}
          direction="row"
          align="center"
          gap={8}
        >
          <button
            type="button"
            className={styles.iconButton}
            onClick={handleDelete}
            aria-label="Delete portfolio card"
          >
            <Trash2 size={20} strokeWidth={1.8} />
          </button>

          <button
            type="button"
            className={styles.iconButton}
            onClick={handleEdit}
            aria-label="Edit portfolio card"
          >
            <Pencil size={20} strokeWidth={1.8} />
          </button>
        </Stack>
      </Stack>
    </div>
  );
};
