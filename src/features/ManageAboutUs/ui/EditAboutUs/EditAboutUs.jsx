import { AboutUsForm } from "../AboutUsForm/AboutUsForm";
import {
  useGetAboutUsQuery,
  useCreateAboutUsMutation,
  useUpdateAboutUsMutation,
} from "@/entities/aboutUs";

import { Skeleton } from "@/shared/ui/Skeleton";
import { toast } from "react-toastify";

export function EditAboutUs() {
  const { data: aboutUsData, refetch, isLoading, error } =
    useGetAboutUsQuery({ isAuth: true });

  const [createAboutUs, { isLoading: isCreating }] =
    useCreateAboutUsMutation();

  const [updateAboutUs, { isLoading: isUpdating }] =
    useUpdateAboutUsMutation();

  const enText =
    aboutUsData?.description?.find((d) => d.lang === "en")?.text || "";

  const ruText =
    aboutUsData?.description?.find((d) => d.lang === "ru")?.text || "";

  const handleSubmit = async (formData) => {
    try {
      const data = new FormData();

      const file = formData.images?.[0]?.file;

      if (file) {
        data.append("image", file);
      }

      const translations = {
        en: formData.text_en,
        ru: formData.text_ru,
      };

      data.append("translations", JSON.stringify(translations));

      
      if (aboutUsData?.description?.length) {
        await updateAboutUs(data).unwrap();
        toast.success("Information updated successfully");
      } else {
        await createAboutUs(data).unwrap();
        toast.success("Information created successfully");
      }

      refetch();
    } catch {
      toast.error("Update failed. Please try later.");
    }
  };

  if (isLoading) {
    return (
      <>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} height="20vh" />
        ))}
      </>
    );
  }

  if (error) {
    return <div>Error loading data</div>;
  }

  return (
    <AboutUsForm
      initialData={{
        text_en: enText,
        text_ru: ruText,
        images: aboutUsData?.image
          ? [
              {
                id: aboutUsData.image._id,
                _id: aboutUsData.image._id,
                preview: aboutUsData.image.src,
                file: null,
              },
            ]
          : [],
      }}
      onSubmit={handleSubmit}
      isLoading={isCreating || isUpdating}
    />
  );
}