import { Modal } from "@/shared/ui/Modal";
import { PortfolioForm } from "../PortfolioForm/PortfolioForm";
import styles from "./PortfolioFormModal.module.scss";

export const PortfolioFormModal = ({
  isOpen,
  onClose,
  mode = "create",
  defaultValues,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <Modal toggleModal={onClose}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        <PortfolioForm
          mode={mode}
          defaultValues={defaultValues}
          onSubmit={onSubmit}
        />
      </div>
    </Modal>
  );
};
