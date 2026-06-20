import { useTranslation } from "react-i18next";
import { Stack } from "@/shared/ui/Stack";
import { useGetAboutUsQuery } from "@/entities/aboutUs";
import { Quotation } from "@/shared/assets/svg/Quotation";
import { Skeleton } from "@/shared/ui/Skeleton";
import style from "./AboutOlesya.module.scss";
import { Typography } from '@/shared/ui/Typography';


export const AboutOlesya = () => {
    const { t, i18n } = useTranslation();
    const { data: aboutUs = {}, isLoading, error } = useGetAboutUsQuery({ lang: i18n.language });
    const { image, description } = aboutUs;

    if (error) return null;

    return (
        <section id="about" className={style.sectionAbout}>

            {isLoading ?
                <Skeleton height="400px" /> :
                <picture className={style.picture}>
                    <img src={image?.src} alt="Olesya Martin interior designer in Atlanta" />
                </picture>
            }

            {isLoading ?
                <Skeleton height="400px" /> :

                <Stack direction="column" gap={32}>
                    <Stack direction="column" className={style.textPadding} gap={8}>
                        {description?.text
                            ?.split("\n")
                            .map((paragraph, index) => {

                                return (

                                    <Typography
                                        key={index}
                                        variant="body14"
                                        className={style.text}
                                        noMargin={true}
                                    >
                                        {paragraph}

                                    </Typography>

                                );
                            })}
                    </Stack>


                    <div className={style.quoteContainer}>
                        <Stack direction="column" gap={24}>

                            <Quotation />

                            <Typography
                                font="poiretOne"
                                className={style.quoteText}
                            >
                                {t("Quote")}
                            </Typography>
                        </Stack>
                    </div>
                </Stack>
            }
        </section>
    );
}