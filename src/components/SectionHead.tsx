import styles from "./SectionHead.module.css";

type SectionHeadProps = {
  eyebrow: string;
  title: string;
};

export function SectionHead({eyebrow, title}: SectionHeadProps) {
  return (
    <div className={styles.head}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`t-lg ${styles.title}`}>{title}</h2>
    </div>
  );
}
