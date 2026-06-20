import { Modal } from "@/shared/ui/Modal";
import { Typography } from "@/shared/ui/Typography";
import { Button } from "@/shared/ui/Button";
import styles from "./ConfirmDeleteModal.module.scss";

export const ConfirmDeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  loading,
}) => {
  if (!isOpen) return null;

  return (
    <Modal toggleModal={onClose}>
      <div className={styles.modal}>
        <Typography className={styles.text}>
          Are you sure you want to delete this card?
        </Typography>

        <div className={styles.actions}>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className={styles.button}
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={onConfirm}
            className={styles.button}
          >
            {loading ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};