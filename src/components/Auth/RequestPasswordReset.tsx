// client/src/components/Auth/RequestPasswordReset.tsx
import { useForm } from 'react-hook-form';
import React, { useState } from 'react';
import { useRequestPasswordResetMutation } from 'atlasx-data-provider/react-query';
import type { TRequestPasswordReset } from 'atlasx-data-provider';
import { Spinner } from '~/components';

function RequestPasswordReset() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<TRequestPasswordReset>();
  const [success, setSuccess] = useState(false);
  const requestPasswordReset = useRequestPasswordResetMutation();

  const onSubmit = (data: TRequestPasswordReset) => {
    requestPasswordReset.mutate(data, {
      onSuccess: () => setSuccess(true),
      onError: () => setSuccess(true),
    });
  };

  if (success) {
    return (
      <div className="text-center text-white">
        <p>If an account exists for that email, a password reset link has been sent.</p>
        <a href="/login" className="mt-6 block auth-option-button w-full">
          &larr; Back to sign in
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-300">
        Enter your email and we'll send you a unique code to reset your password.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-light text-white">Your email address</label>
          <input id="email" type="email" autoComplete="email" {...register('email')} className="auth-input" />
        </div>
        <div className="space-y-4 pt-2">
          <button type="submit" disabled={isSubmitting} className="auth-filled-button w-full">
            {isSubmitting ? <Spinner className="h-5 w-5" /> : 'Reset password'}
          </button>
          <a href="/login" className="auth-option-button w-full block text-center">
            Back to sign in
          </a>
        </div>
      </form>
    </div>
  );
}

export default RequestPasswordReset;
