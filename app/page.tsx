import RegisterForm from '@/components/register-form';
import styles from './page.module.scss'

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const mode = (await searchParams).mode ?? 'login'
  return (
    <main className={styles.main}>
      <RegisterForm mode={mode} />
    </main>
  );
}
