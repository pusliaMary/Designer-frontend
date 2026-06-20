import { Link } from "@/shared/ui/Link";
import { Skeleton } from "@/shared/ui/Skeleton";
import { Stack } from "@/shared/ui/Stack";
import { WhatsAppLink } from "@/shared/ui/WhatsAppLink";
import { useTranslation } from "react-i18next";
import styles from "./Contacts.module.scss";
import { CONTACT_ITEMS } from "../lib/contacts.config";
import { Typography } from '@/shared/ui/Typography';
import { useGetContactsQuery } from "@/entities/contact";


export const Contacts = () => {
  
  const { t } = useTranslation();

  const { data: contacts = {}, isLoading, error } = useGetContactsQuery();

  if (!contacts) return null; //TODO убрать, посло добавления данных, оставить только isLoading и error

  if (error) {
    return (
      <section id="contacts" className={styles.sectionContacts}>
        <Typography>
          {t("Contacts Error")} 
        </Typography>
      </section>
    );
  };

  return (
    <section id="contacts" className={styles.sectionContacts}>
      <Stack direction="column" gap="40">

        <Stack direction="column" gap="24">
          <Typography variant="h2" className={styles.headingStyle}>
            {t("Contact Title")}
          </Typography>

          <Typography className={styles.textStyle}>
            {t("Contact Text")}
          </Typography>
        </Stack>

        <Stack direction="column" gap="16">
          {
            isLoading ? <Skeleton height="5vh" />
            : CONTACT_ITEMS.map(({ _id, icon: Icon, getHref, getText, external }) => {
            
              const href = getHref(contacts);
              const text = getText(contacts);
              
              if (!href || !text) return null;

              return (
                <Stack key={_id} gap="24" align="center">
                  <Icon strokeWidth={1.25} size={40} />
                  <Link 
                    href={href} 
                    ariaLabel={text}
                    external={external}
                  >
                    {text}
                  </Link>
                </Stack>
              )
          })}
        </Stack>

        <Stack className={styles.ctaLink} gap="24" align="center">
          {!isLoading && contacts.phone && <WhatsAppLink phone={contacts.phone} />}
        </Stack>

      </Stack>

      {isLoading ? 
        <Skeleton height="700px"/> :        
          <picture className={styles.picture}>
              <img
              src={contacts.image?.src}
              loading="lazy"
              alt="Olesya Martin"
              />
          </picture>
      }
    </section>
  )
}