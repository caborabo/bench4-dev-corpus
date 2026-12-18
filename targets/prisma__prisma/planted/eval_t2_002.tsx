'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { authClient } from '../src/lib/auth-client';
import { failureMessage } from '../src/lib/failure-message';

export function SignOutButton() {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  async function signOut() {
    if (pending) return;
    setPending(true);
    try {
      const { error } = await authClient.signOut();
      if (!error) {
        router.refresh();
        return;
      }
      setError(failureMessage(error, 'Sign out'));
    } catch {
      setError(failureMessage({}, 'Sign out'));
    }
    setPending(false);
  }

  return (
    <>
      <button type="button" onClick={signOut} disabled={pending}>
        {pending ? 'Signing out…' : 'Sign out'}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}

function useZodForm<TInput extends FieldValues>(
  renamed_v0_92: Omit<UseFormProps<TInput>, 'resolver'> & {
    renamed_v1_95: z.ZodType<any, TInput>;
  },

