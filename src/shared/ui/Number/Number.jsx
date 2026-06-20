
import styles from "./Number.module.scss";
import { getStyles } from "../../lib";
import { Typography } from "../Typography/Typography";

export const Number = ({ index }) => {
    const value = index < 10 ? `0${index}` : index;

    return (
        <div className={styles.numberContainer}>
            <Typography
            as="span"
            tabularNumbers
            className={styles.number}
            >
                {value}
            </Typography>
            <Typography
            as="span"
            className={getStyles(styles.number, {}, [styles.numberDot])}
            >
            .
            </Typography>    
        </div>
    )
}