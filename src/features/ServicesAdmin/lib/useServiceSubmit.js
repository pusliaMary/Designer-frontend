import { useCreateServiceMutation, useUpdateServiceMutation } from "@/entities/services"; 
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { buildServiceFormData } from "./buildServiceFormData";

/*
 Хук для отправки формы Service.
 Инкапсулирует:
 - создание FormData
 - вызов create/update мутаций
 - тосты
 */

export const useServiceSubmit = ({ editingServiceId, onSuccess }) => {
  const isEditing = Boolean(editingServiceId);
  const { i18n } = useTranslation();

  const [createService, { isLoading: createLoading }] = useCreateServiceMutation();
  const [updateService, { isLoading: updateLoading }] = useUpdateServiceMutation();

  const isLoading = createLoading || updateLoading; 

  const submit = useCallback(async (data) => {
    const formData = buildServiceFormData(data, i18n.language);

      try {
        if (isEditing) {
          await updateService({ id: editingServiceId, serviceToUpdate: formData}).unwrap();
          toast.success("Service updated successfully!");
        } 
        
        else {
          await createService(formData).unwrap();
          toast.success("Service created successfully!");
        }

        onSuccess?.();

      } catch (e) {
          toast.error("Something went wrong. Please try again.");
          console.error(e);
      }
    }, [
        isEditing,
        editingServiceId,
        updateService,
        createService,
        onSuccess,
        i18n.language
      ]
  );

  return { submit, isLoading};

}