import { useTranslation } from "react-i18next";
import { Stack } from "@/shared/ui/Stack";
import { Skeleton } from "@/shared/ui/Skeleton";
import { Typography } from "@/shared/ui/Typography";
import { useGetReviewsQuery } from "@/entities/reviews";
import { ReviewsDesktopSlider } from "../ReviewsDesktopSlider/ReviewsDesktopSlider";
import { ReviewsMobileSwiper } from "../ReviewsMobileSwiper/ReviewsMobileSwiper";
import styles from "./ReviewsSection.module.scss";

export const ReviewsSection = () => {
    const { t, i18n } = useTranslation();
    const currentLang = (i18n.language || "en").split("-")[0];

    const {
        data,
        isLoading,
        error,
    } = useGetReviewsQuery({
        lang: currentLang,
    });

    const reviews = Array.isArray(data) ? data : [];

    return (
        <Stack tag="section" id="review" direction="column" gap="32" className={styles.reviewsSection}>
            <Stack direction="column" gap="16">
                <Typography variant="h2" className={styles.heading}>
                    {t("Review")}
                </Typography>

                <Typography variant="body14" className={styles.description}>
                    {t("Reviews Description")}
                </Typography>
            </Stack>

            {isLoading ? (
                <Stack direction="column" gap="16" className={styles.skeletonWrap}>
                    <Skeleton height="220px" />
                    <Skeleton height="220px" />
                </Stack>
            ) : null}

            {!isLoading && error ? <Typography className={styles.errorText}>{t("Reviews Error")}</Typography> : null}

            {!isLoading && !error && reviews.length ? (
                <Stack direction="column" gap="32">
                    <ReviewsMobileSwiper key={`mobile-${currentLang}-${reviews.length}`} reviews={reviews} />

                    <ReviewsDesktopSlider
                        key={`desktop-${currentLang}-${reviews.length}`}
                        reviews={reviews}
                        previousLabel={t("Reviews Prev")}
                        nextLabel={t("Reviews Next")}
                    />
                </Stack>
            ) : null}
        </Stack>
    );
};
