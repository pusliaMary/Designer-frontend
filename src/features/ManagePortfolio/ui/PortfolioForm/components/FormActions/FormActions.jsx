import { Button } from "@/shared/ui/Button";
import styles from "./FormActions.module.scss";

export const FormActions = ({ loading, mode }) => (
  <Button
    type="submit"
    variant="primary"
    size="sm"
    disabled={loading}
    className={styles.submitButton}
  >
    {mode === "edit" ? "Update" : "Create"}
  </Button>
);
