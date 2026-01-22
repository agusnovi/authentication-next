'use client'
import { useFormStatus } from "react-dom";

export default function RegisterSubmission() {
    const { pending } = useFormStatus()
    return <button disabled={pending}>{pending ? 'Creating......' : 'Create Account'}</button>
}