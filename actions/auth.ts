'use server'
import { createUser } from '@/lib/training';

const isInvalidInput = (input: string) => !input || input.trim() === ''

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createRegister(prevState: any, formData: FormData) {
  const user = {
    email: formData.get('email')?.toString() ?? '',
    password: formData.get('password')?.toString() ?? '',
  };

  if (
    isInvalidInput(user.email) ||
    !user.email.includes('@') ||
    isInvalidInput(user.password) ||
    user.password.length < 4
  ) {
    return {
      error: 'empty input.',
    };
  }

  await createUser(user);
}
