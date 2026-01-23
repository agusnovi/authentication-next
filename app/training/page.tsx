import ActivityItem from "@/components/training-item"
import { getTrainings } from "@/lib/training"
import styles from './page.module.scss'
import { verifyAuth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function TrainingPage() {
  const res = await verifyAuth()
  
  if (!res.user) {
    return redirect('/')
  } 
  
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