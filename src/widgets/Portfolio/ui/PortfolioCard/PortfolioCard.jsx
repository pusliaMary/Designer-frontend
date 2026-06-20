import { PortfolioModal } from "../PortfolioModal/PortfolioModal";
import { useMemo, useState } from "react";
import { Stack } from "@/shared/ui/Stack";
import { getStyles } from "@/shared/lib";
import { Slider } from "..//..//ui/Slider/Slider/Slider";
import style from "./PortfolioCard.module.scss";
import {
  useWindowWidth,
  useExpandableText,
  useModal,
} from "@techlabteam/useful-hooks";
import { Button } from "@/shared/ui/Button";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Typography } from "@/shared/ui/Typography";

export const PortfolioCard = ({ card, lang }) => {
  const { t } = useTranslation();
  const [toggleModal, renderModal, isOpen] = useModal();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const width = useWindowWidth();
  const isMobile = width < 768;

  const { title, description = "", type } = card;

  const { isExpanded, displayText, toggleExpanded } = useExpandableText({
    text: description,
    maxLength: 130,
  });

  const designImages = useMemo(() => {
    return Array.isArray(card.images) ? card.images : [];
  }, [card.images]);

  // Для карточки / слайдера before-after
  const beforeAfterSlides = useMemo(() => {
    return (
      card.beforeAfterImages
        ?.filter((section) => section.before?.[0] && section.after?.[0])
        .map((section) => ({
          before: section.before[0].src,
          after: section.after[0].src,
        })) || []
    );
  }, [card.beforeAfterImages]);

  // Для модалки redesign — плоский массив всех фото
  const redesignModalImages = useMemo(() => {
    return (
      card.beforeAfterImages?.flatMap((section) => {
        const result = [];

        if (section.before?.[0]?.src) {
          result.push({
            src: section.before[0].src,
            kind: "before",
          });
        }

        if (section.after?.[0]?.src) {
          result.push({
            src: section.after[0].src,
            kind: "after",
          });
        }

        return result;
      }) || []
    );
  }, [card.beforeAfterImages]);

  const modalImages = useMemo(() => {
    return type === "redesign" ? redesignModalImages : designImages;
  }, [type, redesignModalImages, designImages]);

  const handleImageClick = (image, indexFromSlider = 0) => {
    if (isMobile) return;

    let nextIndex = indexFromSlider;

    if (type === "design") {
      const foundIndex = designImages.findIndex((img) => {
        if (img === image) return true;
        if (typeof img === "string" && typeof image === "string") return img === image;
        if (typeof img === "object" && typeof image === "object") return img?.src === image?.src;
        if (typeof img === "object" && typeof image === "string") return img?.src === image;
        if (typeof img === "string" && typeof image === "object") return img === image?.src;
        return false;
      });

      if (foundIndex !== -1) {
        nextIndex = foundIndex;
      }
    }

    if (type === "redesign") {
      const clickedSrc =
        typeof image === "string" ? image : image?.src || null;

      const foundIndex = redesignModalImages.findIndex(
        (img) => img.src === clickedSrc
      );

      if (foundIndex !== -1) {
        nextIndex = foundIndex;
      } else {
        nextIndex = indexFromSlider * 2;
      }
    }

    setSelectedIndex(nextIndex);
    toggleModal(true);
  };

  const handleToggleText = () => {
    toggleExpanded();
  };

  const isTextLong = description?.length > 130;

  return (
    <figure className={style.photoFigure}>
      <Slider
        images={designImages}
        text={description}
        beforeAfterSlides={beforeAfterSlides}
        onImageClick={handleImageClick}
        toggleModal={toggleModal}
        renderModal={renderModal}
      />

      <Stack
        direction="column"
        gap={16}
        className={getStyles(
          style.textContainer,
          {
            [style.blurred]: isTextLong && isExpanded,
          },
          []
        )}
      >
        <Stack justify="between" className={style.titleContainer}>
          <Typography type="h3" className={style.projectTitle}>
            {title}
          </Typography>

          <Typography type="span" className={style.projectRedesign}>
            {t(type)}
          </Typography>
        </Stack>

        <Typography lang={lang} className={style.photoText}>
          {displayText}
        </Typography>
      </Stack>

      {isTextLong && (
        <Button
          onClick={handleToggleText}
          className={style.showMoreBtn}
        >
          <ChevronDown
            strokeWidth={1.5}
            size={30}
            className={isExpanded ? style.iconUp : ""}
          />
        </Button>
      )}

      <PortfolioModal
        isOpen={isOpen}
        images={modalImages}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
        text={description}
        toggleModal={toggleModal}
        isMobile={isMobile}
      />
    </figure>
  );
};