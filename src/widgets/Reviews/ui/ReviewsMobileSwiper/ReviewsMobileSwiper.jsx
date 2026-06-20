import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Stack } from "@/shared/ui/Stack";
import { Pagination } from "@/shared/ui/Pagination";
import { ReviewsCard } from "../ReviewsCard/ReviewsCard";
import styles from "./ReviewsMobileSwiper.module.scss";

export const ReviewsMobileSwiper = ({ reviews }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    if (!reviews.length) return null;

    const showControls = reviews.length > 1;

    const handlePageChange = (selected) => {
        setActiveIndex(selected);
        swiperRef.current?.swiper?.slideTo(selected);
    };

    return (
        <Stack direction="column" gap="16" className={styles.mobileOnly}>
            <Swiper
                ref={swiperRef}
                className={styles.swiper}
                slidesPerView={1}
                spaceBetween={16}
                initialSlide={activeIndex}
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            >
                {reviews.map((review) => (
                    <SwiperSlide key={review._id}>
                        <article className={styles.slide}>
                            <ReviewsCard review={review} />
                        </article>
                    </SwiperSlide>
                ))}
            </Swiper>

            {showControls ? (
                <Stack justify="center">
                    <Pagination
                        totalItems={reviews.length}
                        itemsPerPage={1}
                        selectedPage={activeIndex}
                        onPageChange={handlePageChange}
                    />
                </Stack>
            ) : null}
        </Stack>
    );
};
