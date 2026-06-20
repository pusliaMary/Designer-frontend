import { useState } from "react";
import { toast } from "react-toastify";
import {
  useDeleteServiceMutation,
  useUpdateFavoriteMutation,
} from "@/entities/services";

export const useServicesAdminMutations = ({ lang }) => {
  const [updateFavorite] = useUpdateFavoriteMutation();
  const [deleteService, { isLoading: isDeleteLoading }] =
    useDeleteServiceMutation();

  const [deletingId, setDeletingId] = useState("");

  const handleDeleteService = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );
    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      await deleteService(id).unwrap();
      toast.success("The service was removed successfully!");
    } catch {
      toast.error("Error deleting. Please try again later");
    } finally {
      setDeletingId("");
    }
  };

  const handleChangeFavorite = async (id) => {
    try {
      await updateFavorite({
        value: id,
        lang,
      }).unwrap();

      toast.success("MOST POPULAR was updated successfully!");
    } catch {
      toast.error("Error changing 'MOST POPULAR'. Please try again later");
    }
  };

  return {
    deletingId,
    isDeleteLoading,
    handleDeleteService,
    handleChangeFavorite,
  };
};