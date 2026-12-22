import styles from "./Faq.module.css";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqProps = {
  items: FaqItem[];
  openFirst?: boolean;
};

export function Faq({items, openFirst = false}: FaqProps) {
  return (
    <div className={styles.faq}>
      {items.map((item, index) => (
        <details key={item.question} open={openFirst && index === 0}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
