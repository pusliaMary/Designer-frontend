import { Stack } from "@/shared/ui/Stack";
import styles from "./PortfolioGrid.module.scss";
import { PortfolioGridItem } from "../PortfolioGridItem/PortfolioGridItem";
import { PortfolioAddCard } from "../PortfolioAddCard/PortfolioAddCard";

export const PortfolioGrid = ({ cards = [], onAdd, onEdit, onDelete }) => {
  return (
    <Stack className={styles.root} direction="column" gap={16} fullWidth>
      <div className={styles.grid}>
        <PortfolioAddCard onClick={onAdd} />

        {cards.map((card) => (
          <PortfolioGridItem
            key={card.id ?? card._id}
            card={card}
            onEdit={() => onEdit(card)}
            onDelete={() => onDelete(card.id ?? card._id)}
          />
        ))}
      </div>
    </Stack>
  );
};
