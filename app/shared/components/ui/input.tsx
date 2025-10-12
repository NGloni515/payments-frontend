'use client';

import {
  Input as ChakraInput,
  type InputProps as ChakraInputProps,
  useRecipe,
} from '@chakra-ui/react';

import { inputRecipe } from '~/shared/theme/recipes/input.recipe';

interface InputProps
  extends Omit<ChakraInputProps, 'colorPalette' | 'variant'> {
  variant?: 'outline' | 'filled' | 'flushed' | 'unstyled';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xs';
}

export default function Input({
  variant = 'outline',
  size = 'md',
  ...props
}: InputProps): React.ReactNode {
  const recipe = useRecipe({ recipe: inputRecipe });
  const styles = recipe({ variant, size });

  return <ChakraInput css={styles} {...props} />;
}
