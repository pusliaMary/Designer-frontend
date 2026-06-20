import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Stack } from "@/shared/ui/Stack";
import { getStyles } from "@/shared/lib";
import { Pagination } from "@/shared/ui/Pagination";
import { BeforeAfter } from "../BeforeAfter/BeforeAfter";
import styles from "./Slider.module.scss"


export const Slider = ({
    text,
    images,
    beforeAfterSlides = [],
    toggleModal,
}) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHorizontal, setIsHorizontal] = useState(true);
    const swiperRef = useRef(null);

    const allSlides = [
        ...beforeAfterSlides.map((pair, i) => ({
            type: "beforeAfter",
            before: pair.before,
            after: pair.after,
            key: `beforeAfter-${i}`,
        })),
        ...images.map((item) => {
  if (typeof item === "string") {
    return { src: item };
  }

  return {
    src: item?.src ?? item?.preview ?? "",
  };
})
    ];

    if (allSlides.length === 0) return null;


    const handleOnPaginationChange = (selected) => {
        setActiveIndex(selected);
        swiperRef.current?.swiper?.slideTo(selected);
    }

    const handleOnSwiperChange = (swiper) => {
        setActiveIndex(swiper.activeIndex);
    }

    const handleImageLoad = (event) => {
        const { naturalWidth, naturalHeight } = event.target;
        setIsHorizontal(naturalWidth > naturalHeight);
    }


    return (
        <Stack
            justify="between"
            align="center"
            direction="column"
            gap="16" max
            className={getStyles(styles.sectionPhoto, {}, [])}
        >


            <Swiper
                onSlideChange={handleOnSwiperChange}
                initialSlide={activeIndex}
                slidesPerView={1}
                spaceBetween={20}
                className={styles.photoContainer_swiper}
                ref={swiperRef}
            >
                {allSlides.map((slide) => {

                    return (
                        <SwiperSlide key={slide.key}>
                            <Stack
                                justify="center"
                                align="center" max
                                className={styles.photoContainer}
                            >

                                <img
                                    className={styles.blurredImg}
                                    src={slide.src}
                                    alt={text}
                                    aria-hidden="true"
                                />
                                {slide.type === "beforeAfter" ? (
                                    <BeforeAfter
                                        images={{
                                            before: { beforeImage: slide.before },
                                            after: { afterImage: slide.after }
                                        }}
                                        swiperRef={swiperRef}
                                        onClick={toggleModal}
                                    />
                                ) : (
                                    <img
                                        className={getStyles(
                                            styles.img,
                                            { [styles.cover]: isHorizontal }, [])}
                                        src={slide.src}
                                        alt={text}
                                        onClick={() => toggleModal(slide.src)}
                                        onLoad={handleImageLoad}
                                    />
                                )}
                            </Stack>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
            <Pagination
                totalItems={allSlides.length}
                itemsPerPage={1}
                onPageChange={handleOnPaginationChange}
                selectedPage={activeIndex}
            />
        </Stack>
    );
};