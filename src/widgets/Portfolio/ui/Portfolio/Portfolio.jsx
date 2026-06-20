import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/Button";
import { Stack } from "@/shared/ui/Stack";
import { Typography } from '@/shared/ui/Typography';
import { Skeleton } from "@/shared/ui/Skeleton";
import { getStyles } from '@/shared/lib';
import { filteredCategories } from "@/shared/lib";
import { EmptyCategoryMessage } from "../EmptyCategoryMessage/EmptyCategoryMessage"
import styles from "./Portfolio.module.scss";
import { PortfolioCard } from "../PortfolioCard/PortfolioCard";
import { useGetPortfolioQuery } from "@/entities/portfolio";

const initialCategory = "Bedroom";
const limit = 3;

export const Portfolio = () => {
    const { t, i18n } = useTranslation();
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const lang = i18n.language;
    const [visibleCount, setVisibleCount] = useState(limit);

    const { data, isLoading, isFetching, error } = useGetPortfolioQuery({
        limit: visibleCount,
        category: activeCategory.toLowerCase(),
        lang,
    });

    const portfolioCards = data?.items || [];
    const totalCount = data?.totalCount || 0;

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setVisibleCount(limit)
    };

    const showMoreItems = () => {
        setVisibleCount(totalCount)
    };

    const targetRef = useRef(null);

    if (error) {
        return (
            <Stack tag='section' className={styles.portfolioSection}>
                <Typography>
                    {t("Portfolio Error")}
                </Typography>
            </Stack>
        )
    }

    return (

        <Stack tag="section" direction="column"
            gap="32" id="portfolio"
            className={styles.portfolioSection}
        >
            <Stack direction="column" gap="16">
                <Typography
                    variant="h2"
                    className={styles.headingStyle}
                >
                    {t("Portfolio")}
                </Typography>
                <Typography className={styles.textStyle}>
                    {t("PortfolioText")}
                </Typography>
            </Stack>


            <Stack
                className={getStyles(styles.portfolioImgBtn, {}, [])}
                ref={targetRef}
            >
                <Stack gap="24" className={styles.content}>
                    {filteredCategories.map(({ label, value }) => (

                        <Button
                            key={value}
                            onClick={() => handleCategoryChange(value)}
                        >

                            {t(label).toUpperCase()}
                        </Button>

                    ))}
                </Stack>

            </Stack>

            <div className={styles.imageContainer}>
                {isLoading ? (
                    Array.from({ length: limit }).map((_, i) => (
                        <Skeleton key={i} height="350px" />
                    ))

                ) : portfolioCards.length > 0 ? (
                    <>
                        {portfolioCards.map((card) => (
                            <PortfolioCard card={card} key={card._id} lang={lang} />
                        ))}
                    </>
                ) : (
                    <EmptyCategoryMessage />
                )}
            </div>


            {portfolioCards?.length < totalCount && (
                <Stack
                    align="center"
                    justify="center"
                    gap="16"
                >
                    <Button
                        className={styles.buttonLoadMore}
                        ariaLabel="See more"
                        onClick={showMoreItems}
                        disabled={isFetching}
                    >
                        {t("See More").toUpperCase()}
                    </Button>
                </Stack>
            )}
            
        </Stack>
    );
};