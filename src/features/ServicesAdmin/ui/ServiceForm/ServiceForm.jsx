import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { TextArea } from "@/shared/ui/TextArea";
import { Skeleton } from "@/shared/ui/Skeleton";
import { useServiceSubmit } from "../../lib/useServiceSubmit";
import { Stack } from "@/shared/ui/Stack";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { serviceZodSchema } from "@/entities/services";

import styles from "./ServiceForm.module.scss";

export const ServiceForm = ({ editingServiceId, onSuccess, serviceData, isLoadingData }) => {
  const { i18n } = useTranslation();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(serviceZodSchema),
    defaultValues: {
      title: "",
      content: "",
      price: "",
    },
  });

  const { submit, isLoading } = useServiceSubmit({ editingServiceId, onSuccess });

  useEffect(() => {
    if (serviceData) {
      const service = serviceData?.service ?? serviceData;

      reset({
        title: service.title ?? "",
        content: service.content ?? "",
        price: service.price ?? "",
      });
    } else {
      reset({
        title: "",
        content: "",
        price: "",
      });
    }
   
  }, [serviceData, reset, i18n.language]);

  const onSubmit = async (formData) => {
    await submit(formData);
  };

  return (
    <Stack max className={styles.serviceForm_container}>
        {isLoadingData ? (
          <Stack direction="column" gap="40" max>
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} height="10vh" />
            ))}
          </Stack>
        ) : (
          <form className={styles.serviceForm} onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Package Title"
              placeholder="Enter package title"
              {...register("title")}
              isError={!!errors.title}
              errorMessage={errors.title?.message}
            />

            <Controller
              name="content"
              control={control}
              render={({ field }) => (
                <TextArea
                  label="Description and list of services"
                  placeholder="Enter description (min 50 characters)"
                  maxLength={1000}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  error={errors.content}
                />
              )}
            />  
              

            <Input
              label="Price"
              placeholder="Price per m²"
              {...register("price")}
              isError={!!errors.price}
              errorMessage={errors.price?.message}
            />

            <Button 
              type="submit" 
              isLoading={isLoading}
              variant="primary"
              size="sm" 
            >
              Submit
            </Button>
          </form>
        )}
      </Stack>
  );
};