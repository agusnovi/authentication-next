import Image from "next/image"
import { Training } from "@/lib/types"
import styles from "./training-item.module.scss"

export default function TrainingItem({
  id,
  title,
  image,
  description,
}: Training) {
  return (
    <div className={styles.box}>
      <div className={styles.image}>
        <Image src={`/images/trainings${image}`} alt={title} width={150} height={200} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}