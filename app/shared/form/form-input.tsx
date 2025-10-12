import { Field } from '@chakra-ui/react';

import Input from '~/shared/components/ui/input';

import type { JSX } from 'react';
import type { FieldError, UseFormRegister } from 'react-hook-form';

interface FormInputProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'filled' | 'flushed';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  error?: FieldError;
}

export default function FormInput({
  name,
  label,
  type = 'text',
  placeholder,
  size = 'md',
  variant = 'outline',
  register,
  error,
}: FormInputProps): JSX.Element {
  return (
    <Field.Root invalid={!!error}>
      <Field.Label>{label}</Field.Label>
      <Input
        type={type}
        placeholder={placeholder}
        size={size}
        variant={variant}
        {...register(name)}
      />
      {error && <Field.ErrorText>{error.message}</Field.ErrorText>}
    </Field.Root>
  );
}
