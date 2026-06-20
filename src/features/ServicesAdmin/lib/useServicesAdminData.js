import { useTranslation } from "react-i18next";
import { useGetServicesQuery } from "@/entities/services";

export const useServicesAdminData = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const { data: servicesData = {}, isLoading, error } = useGetServicesQuery({
    lang,
  });

  const favoriteValue = servicesData?.favorite?.value ?? "";

  const options = Array.isArray(servicesData?.services)
    ? servicesData.services.map((item) => ({
        label: item.title,
        value: item._id,
      }))
    : [];

  return {
    lang,
    servicesData,
    isLoading,
    error,
    favoriteValue,
    options,
  };
};