'use client'
import Image from "next/image"
import Link from "next/link"
import logo from "@/assets/auth-icon.jpg"
import Submission from "./register-submission"
import { useActionState } from "react"
import { getAuthMode } from "@/actions/auth"
import styles from './register-form.module.scss'

export default function RegisterForm({ mode }: { mode: string }) {
  const [state, formAction] = useActionState(getAuthMode.bind(null, mode), {});
  
  return (
    <form className={styles.form} action={formAction}>
      <div className={styles.image}>
        <Image src={logo} alt="icon" width={100} height={100} />
      </div>
      <label htmlFor="email">Email</label>
      <input defaultValue={state.data?.email} id="email" name="email" type="email" />
      <label htmlFor="password">Password</label>
      <input defaultValue={state.data?.password} id="password" name="password" type="password" />
      <Submission mode={mode} />
      <p>
        {mode === 'login' ? (
          <Link href="/?mode=register">Create new account</Link>
        ) : (
          <Link href="/?mode=login">Login with existing account</Link>
        )}
      </p>
      {state.errors && Object.keys(state.errors).length > 0 && (
        <ul className="error">
          {Object.keys(state.errors).map((error) => (
            <li key={error}>{state.errors && state.errors[error]}</li>
          ))}
        </ul>
      )}
    </form>
  );
}