import { Stack } from "@/shared/ui/Stack";
import { Typography } from "@/shared/ui/Typography";
import styles from "./ReviewsCard.module.scss";
import { Quotation } from "@/shared/assets/svg/Quotation";

export const ReviewsCard = ({ review }) => {
  if (!review) return null;

  const textDisplay = review.text || "";
  const usernameDisplay = review.username || "";

  return (
    <Stack direction="column" gap="32" justify="between">
      <Quotation />
      <Typography className={styles.text}>
        {textDisplay}
      </Typography>
      <Typography variant="h3">
        {usernameDisplay}
      </Typography>
    </Stack>
  );
};