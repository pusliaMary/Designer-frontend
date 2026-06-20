import { Stack } from "@/shared/ui/Stack";
import { useEffect, useMemo, useState } from "react";
import styles from "./PortfolioModal.module.scss";
import { getStyles } from "@/shared/lib";
import { Modal } from "@/shared/ui/Modal";

import "swiper/css";
import "swiper/css/navigation";
import { useOverflowHidden } from "@techlabteam/useful-hooks";

import previousButton from "@/shared/assets/svg/previous-button.png";
import nextButton from "@/shared/assets/svg/next-button.png";

export const PortfolioModal = ({
  isOpen,
  images = [],
  text,
  toggleModal,
  selectedIndex = 0,
  setSelectedIndex,
  isMobile,
}) => {
  useOverflowHidden(isOpen);

  const [isHorizontal, setIsHorizontal] = useState(true);

  const closeImageModal = () => {
    toggleModal(false);
  };

  useEffect(() => {}, [isOpen, isMobile, text, selectedIndex, images]);

  const currentImageSrc = useMemo(() => {
    const current = images?.[selectedIndex];

    if (!current) return null;

    // design: ["url1", "url2"]
    if (typeof current === "string") {
      return current;
    }

    // design: [{ src: "url" }]
    if (typeof current === "object" && current.src) {
      return current.src;
    }

    // redesign: [{ before: [...], after: [...] }]
    if (typeof current === "object" && (current.before || current.after)) {
      return (
        current.after?.[0]?.src ||
        current.after?.[0] ||
        current.before?.[0]?.src ||
        current.before?.[0] ||
        null
      );
    }

    return null;
  }, [images, selectedIndex]);

  const nextSlide = () => {
    if (!images?.length) return;

    setSelectedIndex((prevIndex) =>
      prevIndex + 1 > images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const previousSlide = () => {
    if (!images?.length) return;

    setSelectedIndex((prevIndex) =>
      prevIndex - 1 < 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;
    setIsHorizontal(naturalWidth >= naturalHeight);
  };

  const handleImageError = () => {};

  if (!isOpen || isMobile) {
    return null;
  }

  return (
    <Modal toggleModal={closeImageModal}>
      <button
        type="button"
        onClick={previousSlide}
        className={styles.buttonPrev}
      >
        <img src={previousButton} alt="previous" loading="lazy" />
      </button>

      <Stack align="center" justify="center" className={styles.swiper}>
        <Stack
          align="center"
          justify="center"
          className={styles.imageContainer}
          key={selectedIndex}
        >
          {!currentImageSrc && (
            <div style={{ color: "red", padding: "20px" }}>
              Image src not found
            </div>
          )}

          {!isHorizontal && currentImageSrc && (
            <img
              className={styles.blurredImg}
              src={currentImageSrc}
              alt=""
              aria-hidden="true"
            />
          )}

          {currentImageSrc && (
            <img
              className={getStyles(
                styles.mobileSliderImg,
                { [styles.cover]: isHorizontal },
                []
              )}
              src={currentImageSrc}
              alt={text || "portfolio image"}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          )}
        </Stack>
      </Stack>

      <button
        type="button"
        onClick={nextSlide}
        className={styles.buttonNext}
      >
        <img src={nextButton} alt="next" loading="lazy" />
      </button>
    </Modal>
  );
};