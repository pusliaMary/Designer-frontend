import { useState } from "react";
import { useModal } from "@techlabteam/useful-hooks";
import { useGetServiceByIdQuery } from "@/entities/services";

export const useServicesAdminModal = () => {
  const [toggleModal, , isOpen] = useModal();
  const [serviceId, setServiceId] = useState("");

  const { data: serviceData, isLoading: isLoadingData } = useGetServiceByIdQuery(
    serviceId,
    { skip: !serviceId }
  );

  const handleEditService = (id) => {
    setServiceId(id);
    toggleModal("service");
  };

  const handleOpenCreateModal = () => {
    setServiceId("");
    toggleModal("service");
  };

  const handleFormSuccess = () => {
    setServiceId("");
    toggleModal();
  };

  return {
    isOpen,
    toggleModal,
    serviceId,
    serviceData: serviceId ? serviceData : undefined,
    isLoadingData: Boolean(serviceId) && isLoadingData,
    handleEditService,
    handleOpenCreateModal,
    handleFormSuccess,
  };
};