import { useState } from "react";
import { toast } from "react-toastify";
import { Button } from "@/shared/ui/Button";
import styles from "./PortfolioAdminContent.module.scss";

import { PortfolioFormModal } from "../PortfolioFormModal/PortfolioFormModal";
import { PortfolioGrid } from "../PortfolioGrid/PortfolioGrid";
import { ConfirmDeleteModal } from "../ConfirmDeleteModal/ConfirmDeleteModal";

import { usePortfolioCards } from "../../model/usePortfolioCards";
import { useGetPortfolioByIdQuery } from "@/entities/portfolio";

export const PortfolioAdminContent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCardId, setEditingCardId] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingCardId, setDeletingCardId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    visibleCards,
    hasMore,
    createCard,
    updateCard,
    deleteCard,
    loadMore,
  } = usePortfolioCards();

  const { data: editingCard } = useGetPortfolioByIdQuery(editingCardId, {
    skip: !editingCardId,
  });

  const handleOpenCreate = () => {
    setEditingCardId(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (card) => {
    setEditingCardId(card?._id ?? card?.id ?? null);
    setIsModalOpen(true);
  };

  const handleOpenDelete = (id) => {
    setDeletingCardId(id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setDeletingCardId(null);
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!deletingCardId) return;

    try {
      setIsDeleting(true);
      await deleteCard(deletingCardId);
      toast.success("Portfolio card deleted");
      handleCloseDeleteModal();
    } catch (error) {
      toast.error("Failed to delete portfolio card");
      console.error("[DELETE ERROR]", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    setEditingCardId(null);
    setIsModalOpen(false);
  };

  const handleSubmit = async (data) => {
    if (editingCardId) {
      await updateCard(editingCardId, data);
      toast.success("Portfolio card updated successfully");
    } else {
      await createCard(data);
      toast.success("Portfolio card created successfully");
    }

    handleClose();
  };

  return (
    <div className={styles.container}>
      <div className={styles.gridWrapper}>
        <PortfolioGrid
          cards={visibleCards}
          onAdd={handleOpenCreate}
          onEdit={handleOpenEdit}
          onDelete={handleOpenDelete}
        />
      </div>

      {hasMore && (
        <div className={styles.loadMoreWrapper}>
          <Button
            type="button"
            size="xl"
            className={styles.loadMoreButton}
            onClick={loadMore}
          >
            Load More
          </Button>
        </div>
      )}

      <PortfolioFormModal
        isOpen={isModalOpen}
        onClose={handleClose}
        mode={editingCardId ? "edit" : "create"}
        defaultValues={editingCardId ? editingCard : null}
        onSubmit={handleSubmit}
      />

      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
      />
    </div>
  );
};