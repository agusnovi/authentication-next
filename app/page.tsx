'use client'
import RegisterForm from '@/components/register-form';
import { useActionState } from "react"
import { createRegister } from '@/actions/auth';
import styles from './page.module.scss'

export default function Home() {
  const [state, formAction] = useActionState(createRegister, { error: '' });

  return (
    <main className={styles.main}>
      <RegisterForm action={formAction} error={state?.error} />
    </main>
  );
}
