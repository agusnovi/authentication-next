'use server'
import { createUser, getUserByEmail } from '@/lib/users';
import { DynamicObjectString } from '@/lib/types';
import { hashUserPassword, verifyPassword } from '@/lib/hash';
import { redirect } from 'next/navigation';
import { createSession } from '@/lib/auth';

const isInvalidInput = (input: string) => !input || input.trim() === ''

export async function createRegister(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prevState: any,
  formData: FormData,
): Promise<
  Partial<{
    [key: string]: Partial<DynamicObjectString>;
  }>
> {
  const user = {
    email: formData.get('email')?.toString() ?? '',
    password: formData.get('password')?.toString() ?? '',
  };

  const errors: Partial<DynamicObjectString> = {};

  if (isInvalidInput(user.email) || !user.email.includes('@')) {
    errors.email = 'Invalid email input.';
  }

  if (isInvalidInput(user.password) || user.password.length < 9) {
    errors.password = 'Plase enter passrows minimum 8 char.';
  }

  if (Object.keys(errors).length > 0) {
    return {
      ...prevState,
      errors,
    };
  }

  try {
    const id = createUser({
      ...user,
      password: hashUserPassword(user.password),
    });

    await createSession(id.toString());
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      const errors: Partial<DynamicObjectString> = {};
      errors.email = 'Email alredy exist.';

      return {
        ...prevState,
        errors,
      };
    }

    throw error;
  }

  redirect('/training');
}

export async function createLogin(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prevState: any,
  formData: FormData,
): Promise<
  Partial<{
    [key: string]: Partial<DynamicObjectString>;
  }>
> {
  const user = {
    email: formData.get('email')?.toString() ?? '',
    password: formData.get('password')?.toString() ?? '',
  };

  const errors: Partial<DynamicObjectString> = {};

  if (isInvalidInput(user.email) || !user.email.includes('@')) {
    errors.email = 'Invalid email input.';
  }

  if (isInvalidInput(user.password) || user.password.length < 9) {
    errors.password = 'Plase enter passrows minimum 8 char.';
  }

  if (Object.keys(errors).length > 0)
    return { ...prevState, data: { ...user }, errors };

  const exisitingUser = getUserByEmail(user.email);

  if (!exisitingUser) {
    return {
      ...prevState,
      data: { ...user },
      errors: {
        email: 'User not unauthorized.',
      },
    };
  }

  const isMatchPassword = verifyPassword(exisitingUser.password, user.password);

  if (!isMatchPassword) {
    return {
      ...prevState,
      errors: {
        email: 'User not unauthorized.',
      },
    };
  }

  await createSession(exisitingUser.id.toString());
  redirect('/training');
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getAuthMode(mode: string, prevState: any, formData: FormData) {
  if (mode === "login") {
    return createLogin(prevState, formData)
  }

  return createRegister(prevState, formData)
}
