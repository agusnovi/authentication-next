import Image from "next/image"
import logo from "@/assets/auth-icon.jpg"
import RegisterSubmission from "./register-submission"
import styles from './register-form.module.scss'

export default function RegisterForm({
  action,
  error,
}: {
  action: (payload: FormData) => void;
  error?: string;
}) {
  return (
    <form className={styles.form} action={action}>
      <div className={styles.image}>
        <Image src={logo} alt="icon" width={100} height={100} />
      </div>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" required type="email" />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" required type="password" />
      <RegisterSubmission />
      <p>Login with existing account.</p>
      {error && error.length > 0 && <p className="error">{error}</p>}
    </form>
  );
}