import styles from "./PortfolioAddCard.module.scss";

export const PortfolioAddCard = ({ onClick }) => {
  return (
    <div className={styles.addCard} onClick={onClick}>
      <button
        type="button"
        className={styles.circle}
        aria-label="Add portfolio card"
      >
        +
      </button>
    </div>
  );
};
