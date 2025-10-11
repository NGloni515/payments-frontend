import { defineRecipe } from '@chakra-ui/react';

export const buttonRecipe = defineRecipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontWeight: 'medium',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    position: 'relative',
    _disabled: {
      opacity: 0.6,
      cursor: 'not-allowed',
    },
    _hover: {
      _disabled: {
        opacity: 0.6,
      },
    },
    _loading: {
      opacity: 0.6,
      cursor: 'not-allowed',
      '&::after': {
        content: '""',
        position: 'absolute',
        width: '1rem',
        height: '1rem',
        border: '2px solid transparent',
        borderTop: '2px solid currentColor',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
      },
    },
  },
  variants: {
    variant: {
      // Variante neutral (gris claro)
      neutral: {
        bg: 'brandBase.200',
        color: 'brandBase.content',
        _hover: {
          bg: 'brandBase.300',
        },
      },
      // Variante primary (azul vibrante)
      primary: {
        bg: 'brandPrimary.500',
        color: 'brandPrimary.content',
        _hover: {
          bg: 'blue.600',
        },
      },
      // Variante secondary (gris azulado oscuro)
      secondary: {
        bg: 'brandSecondary.500',
        color: 'brandSecondary.content',
        _hover: {
          bg: 'slate.600',
        },
      },
      // Variante accent (verde azulado/teal)
      accent: {
        bg: 'brandAccent.500',
        color: 'brandAccent.content',
        _hover: {
          bg: 'teal.600',
        },
      },
      // Variante info (azul información)
      info: {
        bg: 'brandInfo.500',
        color: 'brandInfo.content',
        _hover: {
          bg: 'sky.600',
        },
      },
      // Variante success (verde éxito)
      success: {
        bg: 'brandSuccess.500',
        color: 'brandSuccess.content',
        _hover: {
          bg: 'green.600',
        },
      },
      // Variante warning (amarillo)
      warning: {
        bg: 'brandWarning.500',
        color: 'brandWarning.content',
        _hover: {
          bg: 'yellow.600',
        },
      },
      // Variante error (rojo)
      error: {
        bg: 'brandError.500',
        color: 'brandError.content',
        _hover: {
          bg: 'red.600',
        },
      },
      // Variante ghost (transparente)
      ghost: {
        bg: 'transparent',
        color: 'brandBase.content',
        _hover: {
          bg: 'brandBase.200',
        },
      },
    },
    size: {
      xs: {
        padding: '0.25rem 0.5rem',
        fontSize: '0.75rem',
        minHeight: '1.5rem',
      },
      sm: {
        padding: '0.375rem 0.75rem',
        fontSize: '0.875rem',
        minHeight: '2rem',
      },
      md: {
        padding: '0.5rem 1rem',
        fontSize: '1rem',
        minHeight: '2.5rem',
      },
      lg: {
        padding: '0.75rem 1.5rem',
        fontSize: '1.125rem',
        minHeight: '3rem',
      },
      xl: {
        padding: '1rem 2rem',
        fontSize: '1.25rem',
        minHeight: '3.5rem',
      },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
