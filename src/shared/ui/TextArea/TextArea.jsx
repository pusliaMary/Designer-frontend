import { forwardRef } from "react";
import { Stack } from "../Stack/Stack";
import styles from "./TextArea.module.scss";
import { getStyles } from "../../lib";
import { Typography } from "../Typography";

export const TextArea = forwardRef(({
    label,
    register,
    className,
    error,
    ...otherProps
}, ref) => {

    const mode = {
        [styles.error]: !!error
    };

    return (
        <Stack direction="column" gap="8" max>
            <label className={styles.label}>
                {label}
                <textarea
                    ref={ref}
                    {...register}
                    {...otherProps}
                    className={getStyles(styles.textarea, mode, [className])}
                />
            </label>

            <div className={styles.fieldMeta}>
                {error && (
                    <Typography as="span" variant="body12"
                        className={styles.errorMessage}>
                        {error.message}
                    </Typography>
                )}

                {otherProps.maxLength && (
                    <Typography as="span" variant="body12"
                        className={styles.charCounter}>
                        {(otherProps.value || "").length} / {otherProps.maxLength}
                    </Typography>
                )}
            </div>
        </Stack>
    );
});

TextArea.displayName = "TextArea";