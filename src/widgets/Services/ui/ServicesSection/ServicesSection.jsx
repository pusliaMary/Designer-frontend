import { useTranslation } from "react-i18next";
import { ServicesItem } from "@/entities/services";
import { Skeleton } from "@/shared/ui/Skeleton/Skeleton";
import { Stack } from "@/shared/ui/Stack/Stack";
import { Typography } from "@/shared/ui/Typography";
import { WhatsAppLink } from "@/shared/ui/WhatsAppLink";
import styles from "./ServicesSection.module.scss";
import { useGetServicesQuery } from "@/entities/services";
import { useGetContactsQuery } from "@/entities/contact";



export const ServicesSection = () => {
  const { t, i18n } = useTranslation();
  const { data: packages = {}, isLoading, error } = useGetServicesQuery({ lang: i18n.language });
  const { data: contacts = {} } = useGetContactsQuery();

  if (!packages) return null; //TODO убрать, посло добавления данных, оставить только isLoading и error
  if (!contacts) return null; //TODO убрать, посло добавления данных, оставить только isLoading и error

  return (
    <Stack tag="section" id="services-and-prices"
      direction="column" gap="32"
      className={styles.services}
    >
      <Stack direction="column" gap="16">
        <Typography
          variant="h2"
          className={styles.headingStyle}
        >
          {t("Services")}
        </Typography>
        <Typography className={styles.textStyle}>
          {t("ServiceText")}
        </Typography>
      </Stack>
      <Stack direction="column" gap="24" fullWidth className={styles.servicesItem}>
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} height="10vh" />)
        ) : error ? (
          <Typography color="error">
            {t("Error loading services")}: {error?.message || t("Something went wrong")}
          </Typography>
        ) : (
          packages?.services?.map(item => (
            <ServicesItem
              key={item._id}
              item={item}
              value={packages?.favorite?.value}
              defaultOpen={item._id === "1"}
              isLoading={isLoading}
            />
          ))
        )}
      </Stack>
      <Stack
        direction="column"
        align="center"
        className={styles.container}
        gap="8"
      >
        <Typography>
          {t("CTA Section Text")}
        </Typography>
        {!isLoading && contacts.phone && <WhatsAppLink phone={contacts.phone} />}

      </Stack>
    </Stack>

  )
}


