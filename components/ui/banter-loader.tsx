import styles from "./banter-loader.module.css";

export function BanterLoader({ label = "Carregando" }: { label?: string }) {
  return (
    <div role="status">
      <div aria-hidden className={styles.loader}>
        {Array.from({ length: 9 }, (_, index) => (
          <div key={index} className={styles.box} />
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
