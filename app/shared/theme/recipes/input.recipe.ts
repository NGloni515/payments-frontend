import { defineRecipe } from '@chakra-ui/react';

export const inputRecipe = defineRecipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    width: 'full',
    borderRadius: '0.5rem',
    border: '1px solid',
    borderColor: 'brandBase.300',
    bg: 'white',
    color: 'brandBase.content',
    transition: 'all 0.2s ease-in-out',
    _placeholder: {
      color: 'brandBase.300',
    },
    _focus: {
      outline: 'none',
      borderColor: 'brandPrimary.500',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
    },
    _disabled: {
      opacity: 0.6,
      cursor: 'not-allowed',
      bg: 'brandBase.200',
    },
    _invalid: {
      borderColor: 'brandError.500',
      _focus: {
        borderColor: 'brandError.500',
        boxShadow: '0 0 0 3px rgba(239, 68, 68, 0.1)',
      },
    },
  },
  variants: {
    size: {
      xs: {
        height: '2rem',
        padding: '0.25rem 0.5rem',
        fontSize: '0.75rem',
      },
      sm: {
        height: '2.25rem',
        padding: '0.375rem 0.75rem',
        fontSize: '0.875rem',
      },
      md: {
        height: '2.5rem',
        padding: '0.5rem 1rem',
        fontSize: '1rem',
      },
      lg: {
        height: '3rem',
        padding: '0.75rem 1rem',
        fontSize: '1.125rem',
      },
      xl: {
        height: '3.5rem',
        padding: '1rem 1.25rem',
        fontSize: '1.25rem',
      },
    },
    variant: {
      outline: {
        border: '1px solid',
        borderColor: 'brandBase.300',
        bg: 'white',
        _hover: {
          borderColor: 'brandBase.content',
        },
      },
      filled: {
        border: 'none',
        bg: 'brandBase.200',
        _hover: {
          bg: 'brandBase.300',
        },
        _focus: {
          bg: 'white',
          border: '1px solid',
          borderColor: 'brandPrimary.500',
        },
      },
      flushed: {
        border: 'none',
        borderBottom: '1px solid',
        borderBottomColor: 'brandBase.300',
        borderRadius: '0',
        bg: 'transparent',
        _hover: {
          borderBottomColor: 'brandBase.content',
        },
        _focus: {
          borderBottomColor: 'brandPrimary.500',
          boxShadow: 'none',
        },
      },
      unstyled: {
        border: 'none',
        bg: 'transparent',
        _focus: {
          boxShadow: 'none',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'outline',
  },
});
