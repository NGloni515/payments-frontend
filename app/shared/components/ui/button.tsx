'use client';

import {
  Button as ChakraButton,
  type ButtonProps as ChakraButtonProps,
  useRecipe,
} from '@chakra-ui/react';

import { buttonRecipe } from '~/shared/theme/recipes/button.recipe';

interface ButtonProps
  extends Omit<ChakraButtonProps, 'colorPalette' | 'variant'> {
  variant?:
    | 'neutral'
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'info'
    | 'success'
    | 'warning'
    | 'error'
    | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xs';
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  ...props
}: ButtonProps): React.ReactNode {
  const recipe = useRecipe({ recipe: buttonRecipe });
  const styles = recipe({ variant, size });

  return (
    <ChakraButton css={styles} {...props}>
      {children}
    </ChakraButton>
  );
}
