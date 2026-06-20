import { CirclePlus, Pencil, Trash2 } from "lucide-react";
import { Skeleton } from "@/shared/ui/Skeleton";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from "@/shared/ui/Typography";
import { Button } from "@/shared/ui/Button";
import { Modal } from "@/shared/ui/Modal";
import { LangSwitcher } from "@/features/LangSwitcher";
import { useReviewsAdminPage } from "../../lib/useReviewsAdminPage";
import { ReviewForm } from "../ReviewForm/ReviewForm";
import styles from "./ReviewsAdminPage.module.scss";

export const ReviewsAdminPage = () => {
  const {
    reviews,
    isLoading,
    error,
    isOpen,
    editingReview,
    deletingId,
    isSubmitting,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleDeleteReview,
  } = useReviewsAdminPage();

  if (error) {
    return <Typography>Failed to load reviews</Typography>;
  }

  return (
    <Stack direction="column" gap="32" fullWidth>
      <LangSwitcher />

      {isLoading ? (
        <Stack direction="column" gap="24" fullWidth>
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} height="10vh" />
          ))}
        </Stack>
      ) : (
        <Stack direction="column" gap="16" fullWidth>
          {reviews.map((review) => (
            <Stack key={review._id} className={styles.reviewItem} justify="between" gap="16">
              <Stack direction="column" gap="8" className={styles.content}>
                <Typography className={styles.meta}>{review.lang?.toUpperCase() || "EN"}</Typography>
                <Typography>{review.text}</Typography>
                <Typography className={styles.author}>{review.username}</Typography>
              </Stack>

              <Stack gap="8" className={styles.actions}>
                <Button onClick={() => openEditModal(review)}>
                  <Pencil strokeWidth={1.5} size={20} />
                </Button>
                <Button
                  onClick={() => handleDeleteReview(review._id)}
                  isLoading={deletingId === review._id}
                >
                  <Trash2 strokeWidth={1.5} size={20} />
                </Button>
              </Stack>
            </Stack>
          ))}

          {!reviews.length && (
            <Typography className={styles.emptyText}>No reviews found for selected language</Typography>
          )}
        </Stack>
      )}

      <Button className={styles.addReviewButton} onClick={openCreateModal}>
        <CirclePlus size={35} />
      </Button>

      {isOpen && (
        <Modal toggleModal={closeModal}>
          <ReviewForm
            initialData={editingReview}
            onSubmit={handleSubmit}
            isLoading={isSubmitting}
          />
        </Modal>
      )}
    </Stack>
  );
};
