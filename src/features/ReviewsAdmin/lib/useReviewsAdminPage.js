import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import {
  useCreateReviewMutation,
  useDeleteReviewMutation,
  useGetReviewsQuery,
  useUpdateReviewMutation,
} from "@/entities/reviews";

export const useReviewsAdminPage = () => {
  const { i18n } = useTranslation();
  const currentLang = (i18n.language || "en").split("-")[0];
  const [isOpen, setIsOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [deletingId, setDeletingId] = useState("");

  const { data, isLoading, error } = useGetReviewsQuery({
    lang: currentLang,
    isAuth: true,
  });

  const [createReview, { isLoading: isCreating }] = useCreateReviewMutation();
  const [updateReview, { isLoading: isUpdating }] = useUpdateReviewMutation();
  const [deleteReview] = useDeleteReviewMutation();

  const openCreateModal = () => {
    setEditingReview(null);
    setIsOpen(true);
  };

  const openEditModal = (review) => {
    setEditingReview(review);
    setIsOpen(true);
  };

  const closeModal = () => {
    setEditingReview(null);
    setIsOpen(false);
  };

  const handleSubmit = async (formData) => {
    const payload = {
      text: formData.text,
      username: formData.username,
      lang: formData.lang,
    };

    try {
      if (editingReview?._id) {
        await updateReview({
          id: editingReview._id,
          reviewToUpdate: payload,
        }).unwrap();
        toast.success("Review updated successfully");
      } else {
        await createReview(payload).unwrap();
        toast.success("Review created successfully");
      }

      closeModal();
    } catch {
      toast.error("Failed to save review");
    }
  };

  const handleDeleteReview = async (id) => {
    const shouldDelete = window.confirm("Are you sure you want to delete this review?");
    if (!shouldDelete) return;

    try {
      setDeletingId(id);
      await deleteReview(id).unwrap();
      toast.success("Review deleted successfully");
    } catch {
      toast.error("Failed to delete review");
    } finally {
      setDeletingId("");
    }
  };

  return {
    reviews: Array.isArray(data) ? data : [],
    isLoading,
    error,
    isOpen,
    editingReview,
    deletingId,
    isSubmitting: isCreating || isUpdating,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleDeleteReview,
  };
};
