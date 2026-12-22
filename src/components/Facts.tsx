import styles from "./Facts.module.css";

export type Fact = {
  title: string;
  text: string;
};

type FactsProps = {
  items: Fact[];
  columns?: 2 | 4;
  className?: string;
};

export function Facts({items, columns = 4, className}: FactsProps) {
  return (
    <div className={[styles.facts, columns === 2 ? styles.two : "", className ?? ""].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <div key={item.title}>
          <b>{item.title}</b>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
