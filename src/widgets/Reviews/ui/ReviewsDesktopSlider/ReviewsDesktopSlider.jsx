import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Stack } from "@/shared/ui/Stack";
import { Pagination } from "@/shared/ui/Pagination";
import { ReviewsCard } from "../ReviewsCard/ReviewsCard";
import styles from "./ReviewsDesktopSlider.module.scss";

const DESKTOP_PER_PAGE = 3;

export const ReviewsDesktopSlider = ({ reviews, previousLabel, nextLabel }) => {
    const [activePage, setActivePage] = useState(0);
    const swiperRef = useRef(null);

    const pages = useMemo(() => {
        const chunks = [];

        for (let index = 0; index < reviews.length; index += DESKTOP_PER_PAGE) {
            chunks.push(reviews.slice(index, index + DESKTOP_PER_PAGE));
        }

        return chunks;
    }, [reviews]);

    if (!pages.length) return null;

    const showControls = pages.length > 1;

    const handlePrev = () => {
        swiperRef.current?.swiper?.slidePrev();
    };

    const handleNext = () => {
        swiperRef.current?.swiper?.slideNext();
    };

    const handlePageChange = (selected) => {
        setActivePage(selected);
        swiperRef.current?.swiper?.slideTo(selected);
    };

    return (
        <Stack direction="column" gap="24" className={styles.desktopOnly}>
            <div className={`${styles.viewportWrap} ${!showControls ? styles.viewportWrapFull : ""}`}>
                {showControls ? (
                    <button
                        type="button"
                        aria-label={previousLabel}
                        className={styles.iconButton}
                        onClick={handlePrev}
                    >
                        <ChevronLeft strokeWidth={1} size={40} />
                    </button>
                ) : null}

                <Swiper
                    ref={swiperRef}
                    className={styles.swiper}
                    slidesPerView={1}
                    spaceBetween={16}
                    initialSlide={activePage}
                    onSlideChange={(swiper) => setActivePage(swiper.activeIndex)}
                >
                    {pages.map((items, index) => (
                        <SwiperSlide key={index}>
                            <div className={styles.page}>
                                {items.map((review) => (
                                    <article key={review._id} className={styles.slide}>
                                        <ReviewsCard review={review} />
                                    </article>
                                ))}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {showControls ? (
                    <button
                        type="button"
                        aria-label={nextLabel}
                        className={styles.iconButton}
                        onClick={handleNext}
                    >
                        <ChevronRight strokeWidth={1} size={40} />
                    </button>
                ) : null}
            </div>

            {showControls ? (
                <Stack justify="center">
                    <Pagination
                        totalItems={pages.length}
                        itemsPerPage={1}
                        selectedPage={activePage}
                        onPageChange={handlePageChange}
                    />
                </Stack>
            ) : null}
        </Stack>
    );
};
