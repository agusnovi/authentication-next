'use client'
import { useFormStatus } from "react-dom";

export default function Submission({mode}:{mode: string}) {
  const { pending } = useFormStatus()
  const isLoginMode = mode === 'login'

    return (
      <button disabled={pending}>
        {pending
          ? isLoginMode
            ? 'Login....'
            : ' Creating......'
                : isLoginMode ? 'Login Account' : 'Create Account'
            }
      </button>
    )
}
