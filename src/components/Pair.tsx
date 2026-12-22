import type {ReactNode} from "react";
import styles from "./Pair.module.css";

type PairProps = {
  title: string;
  titleSize?: "lg" | "xl";
  children: ReactNode;
};

export function Pair({title, titleSize = "lg", children}: PairProps) {
  return (
    <div className={styles.pair}>
      <h2 className={titleSize === "xl" ? "t-xl" : `t-lg ${styles.lg}`}>{title}</h2>
      <div className={styles.side}>{children}</div>
    </div>
  );
}
