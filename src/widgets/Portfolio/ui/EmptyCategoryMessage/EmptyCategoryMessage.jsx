import { useTranslation } from "react-i18next";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from '@/shared/ui/Typography';
import emptyRoom from "@/shared/assets/images/empty-room.webp"
import quote from "@/shared/assets/images/quote-right-icon.webp";
import styles from "./EmptyCategoryMessage.module.scss";


export const EmptyCategoryMessage = () => {
    const { t } = useTranslation();
    
    return (
        <Stack justify="center" gap="24" 
            className={styles.emptyMessage}
        >
            <img src={emptyRoom} alt="empty-room" loading="lazy"/>
            <Stack direction="column" gap="16"
                className={styles.text} align="center"
                
            > 
                <Typography size="md" className={styles.uppertext}>
                    {t("NoExamplesInCategory")}
                </Typography>
                <img src={quote} alt="quote" className={styles.quote} />
                <Typography className={styles.shorttext}>
                    {t("BeUpdate")}
                </Typography>
            </Stack>
        </Stack>
    );
};
