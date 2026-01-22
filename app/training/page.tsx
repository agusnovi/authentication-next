import ActivityItem from "@/components/training-item"
import { getTrainings } from "@/lib/training"
import styles from './page.module.scss'

export default function TrainingPage() {
    const trainings = getTrainings()

    return (
      <>
        <header className={styles.header}>
          <h1>Find your favorite activity</h1>
        </header>
        <main className={styles.main}>
          {trainings.map((training) => (
            <ActivityItem key={training.id} {...training} />
          ))}
        </main>
      </>
    );
}