import Board from "../components/Board";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Kanban Board</h1>
      </header>
      <Board />
    </div>
  );
}
