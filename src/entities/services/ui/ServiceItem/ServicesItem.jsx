import { memo, useId, useState } from "react";
import { Stack } from "@/shared/ui/Stack";
import desktopBadge from "@/shared/assets/images/most-popular.webp";
import { ChevronDown, Minus, Plus } from "lucide-react";
import styles from "./ServicesItem.module.scss";
import { Typography } from "@/shared/ui/Typography";



export const ServicesItem = memo(({ item, defaultOpen, children, value }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();


  if (!item) return null;

  const { _id, title, price, content } = item;


  const titleDisplay = title || "Service name";
  const priceDisplay = price || "—";
  const contentDisplay = content || "Description is unavailable";


  const handleIsOpen = () => {
    setIsOpen(!isOpen);
  };


  const is3DVisionPack = String(_id) === String(value);


  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleIsOpen();
    }
  };


  return (
    <div className={styles.servicesItem}>
      <Stack
        className={styles.titleContainer}
        justify="between"
        align="center"
        gap="16"
        onClick={handleIsOpen}
        aria-expanded={isOpen}
        aria-controls={contentId}
        tabIndex="0"
        role="button"
        onKeyDown={handleKeyDown}
      >
        <Stack gap="24" align="center">
          <ChevronDown
            aria-hidden="true"
            focusable="false"
            strokeWidth={1}
            size={48}
            className={isOpen ? styles.opened : styles.closed}
          />
          <Typography className={styles.title} font="poiretOne">
            {titleDisplay}
          </Typography>
        </Stack>


        {is3DVisionPack && (
          <img
            src={desktopBadge}
            alt="Most Popular"
            className={styles.badge}
          />
        )}


        <Stack gap="32">
          <Typography
            className={styles.desktopPrice}
            font="poiretOne"
          >
            {priceDisplay}
          </Typography>
          {children}
          {isOpen ? (
            <Minus
              aria-hidden="true"
              focusable="false"
              className={styles.svgMobile}
              strokeWidth={1}
              size={32}
            />
          ) : (
            <Plus
              aria-hidden="true"
              focusable="false"
              className={styles.svgMobile}
              strokeWidth={1}
              size={32}
            />
          )}
        </Stack>
      </Stack>


      {isOpen && (
        <Stack id={contentId} direction="column" gap="16" className={styles.list}>
          <Typography className={styles.content}>
            {contentDisplay}
          </Typography>

          <Typography
            className={styles.mobilePrice}
            font="poiretOne"
          >
            {priceDisplay}
          </Typography>
        </Stack>
      )}
    </div>
  );
});

ServicesItem.displayName = "ServicesItem";
