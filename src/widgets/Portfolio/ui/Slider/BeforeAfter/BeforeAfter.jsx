import { useState, useRef, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ChevronsLeftRight } from "lucide-react";
import { Typography } from '@/shared/ui/Typography';
import { Stack } from "@/shared/ui/Stack";
import styles from "./BeforeAfter.module.scss";

export const BeforeAfter = ({
  images,
  onClick,
  swiperRef
}) => {
  const { t } = useTranslation();
  const [sliderPercent, setSliderPercent] = useState(50);

  const containerRef = useRef(null);
  const sliderHandleRef = useRef(null);

  const isDraggingSlider = useRef(false);
  const animationFrameId = useRef(null);
  const dragStartX = useRef(0);
  const dragStartPercent = useRef(50);
  const wasSliderDraggedRecently = useRef(false);

  const onPointerMoveRef = useRef(null);
  const onPointerUpRef = useRef(null);

  const disableSwiperSwipe = useCallback(() => {
    if (swiperRef && swiperRef.current) {
      swiperRef.current.swiper.allowTouchMove = false;
    }
  }, [swiperRef]);

  const enableSwiperSwipe = useCallback(() => {
    if (swiperRef && swiperRef.current) {
      swiperRef.current.swiper.allowTouchMove = true;
    }
  }, [swiperRef]);

  const updateSliderPercent = useCallback((percent) => {
    const clamped = Math.max(0, Math.min(100, percent));

    if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);

    animationFrameId.current = requestAnimationFrame(() => {
      if (!containerRef.current || !sliderHandleRef.current) return;
      containerRef.current.style.setProperty("--slider-position", `${clamped}%`);
      sliderHandleRef.current.style.left = `${clamped}%`;
      setSliderPercent(clamped);
    });
  }, []);

  useEffect(() => {
    updateSliderPercent(50);
  }, [updateSliderPercent]);

  const handleSliderMove = useCallback((clientX) => {
    if (!isDraggingSlider.current || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const dragDeltaX = clientX - dragStartX.current;
    const containerWidth = containerRect.width;
    const newPercent = dragStartPercent.current + (dragDeltaX / containerWidth) * 100;

    updateSliderPercent(newPercent);
  }, [updateSliderPercent]);

  const handlePointerMove = useCallback((e) => {
    if (e.cancelable) e.preventDefault();
    handleSliderMove(e.clientX);
  }, [handleSliderMove]);

  const handleSliderDragEnd = useCallback(() => {
    isDraggingSlider.current = false;
    if (onPointerMoveRef.current) document.removeEventListener("pointermove", onPointerMoveRef.current);
    if (onPointerUpRef.current) document.removeEventListener("pointerup", onPointerUpRef.current);

    enableSwiperSwipe();

    if (sliderHandleRef.current) {
      sliderHandleRef.current.classList.remove(styles.dragging);
    }

    wasSliderDraggedRecently.current = true;
    setTimeout(() => {
      wasSliderDraggedRecently.current = false;
    }, 100);
  }, [enableSwiperSwipe]);


  useEffect(() => {
    onPointerMoveRef.current = handlePointerMove;
    onPointerUpRef.current = handleSliderDragEnd;
  }, [handlePointerMove, handleSliderDragEnd]);



  const handleSliderDragStart = useCallback((e) => {
    if (!containerRef.current) return;

    e.stopPropagation();
    if (e.cancelable) e.preventDefault();

    isDraggingSlider.current = true;
    dragStartX.current = e.clientX;
    dragStartPercent.current = sliderPercent;

    disableSwiperSwipe();

    if (sliderHandleRef.current) {
      sliderHandleRef.current.classList.add(styles.dragging);
    }
    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handleSliderDragEnd);

    if (onPointerMoveRef.current) document.addEventListener("pointermove", onPointerMoveRef.current, { passive: false });
    if (onPointerUpRef.current) document.addEventListener("pointerup", onPointerUpRef.current);
  }, [handleSliderDragEnd, handlePointerMove, sliderPercent, disableSwiperSwipe]);

  const handleImageClick = (e) => {
    if (isDraggingSlider.current || wasSliderDraggedRecently.current) return;

    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const containerWidth = rect.width;

    const clickedImage = clickX / containerWidth < sliderPercent / 100
      ? images.before.beforeImage
      : images.after.afterImage;

    onClick(clickedImage);
  };

  return (
    <Stack
      fullWidth
      ref={containerRef}
      className={styles.container}
      onClick={handleImageClick}
    >

      <img
        src={images.before.beforeImage}
        alt="Before"
        className={styles.beforeImage}
        draggable="false"
      />

      <Typography
        variant="body14"
        as="span"
        className={styles.beforeLabel}
        noMargin
      >
        {t("Before")}
      </Typography>

      <div
        className={styles.afterWrapper}
        style={{ clipPath: `inset(0 0 0 calc(100 - ${sliderPercent}%))` }}
      >
        <img
          src={images.after.afterImage}
          alt="After"
          className={styles.afterImage}
          draggable="false"
        />

        <Typography
          variant="body14"
          as="span"
          className={styles.afterLabel}
          noMargin
        >
          {t("After")}
        </Typography>
      </div>

      <Stack
        align="center"
        justify="center"
        ref={sliderHandleRef}
        className={styles.slider}
        style={{ left: `${sliderPercent}%` }}
        onPointerDown={handleSliderDragStart}
        onPointerUp={handleSliderDragEnd}
      >
        <Stack align="center" justify="center" className={styles.sliderHandle}>
          <ChevronsLeftRight color="var(--gray-dark-color)" size={20} />
        </Stack>
      </Stack>
    </Stack>
  );
};