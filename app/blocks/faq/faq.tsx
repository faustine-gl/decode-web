import styles from "./faq.module.css";

export function Faq({ titre, questions }: { titre: string; questions: readonly { q: string; r: string }[] }) {
  return (
    <section className={styles.faq}>
      <h2>{titre}</h2>
      <div>
        {questions.map((item, index) => (
          <details key={item.q} open={index === 0}>
            <summary>{item.q}</summary>
            <p>{item.r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
