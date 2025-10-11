// Tema Corporate de DaisyUI para Chakra UI v3

import { defineConfig } from '@chakra-ui/react';

import { buttonRecipe } from './recipes/button.recipe';
import { inputRecipe } from './recipes/input.recipe';

export const corporateTheme = defineConfig({
  theme: {
    recipes: {
      button: buttonRecipe,
      input: inputRecipe,
    },
    tokens: {
      colors: {
        brandBase: {
          100: { value: '#FFFFFF' }, // Blanco puro
          200: { value: '#EDEDED' }, // Gris muy claro
          300: { value: '#DBDBDB' }, // Gris claro
          content: { value: '#393939' }, // Gris oscuro para texto
        },
        brandPrimary: {
          500: { value: '#3B82F6' }, // Azul principal
          content: { value: '#FFFFFF' }, // Blanco para texto sobre primario
        },
        brandSecondary: {
          500: { value: '#64748B' }, // Gris azulado
          content: { value: '#FFFFFF' }, // Blanco para texto sobre secundario
        },
        brandAccent: {
          500: { value: '#14B8A6' }, // Verde azulado/teal
          content: { value: '#FFFFFF' }, // Blanco para texto sobre acento
        },
        brandNeutral: {
          950: { value: '#000000' }, // Negro puro
          content: { value: '#FFFFFF' }, // Blanco para texto sobre neutral
        },
        brandInfo: {
          500: { value: '#0EA5E9' }, // Azul información
          content: { value: '#FFFFFF' }, // Blanco para texto sobre info
        },
        brandSuccess: {
          500: { value: '#22C55E' }, // Verde éxito
          content: { value: '#FFFFFF' }, // Blanco para texto sobre success
        },
        brandWarning: {
          500: { value: '#F59E0B' }, // Amarillo advertencia
          content: { value: '#000000' }, // Negro para texto sobre warning
        },
        brandError: {
          500: { value: '#EF4444' }, // Rojo error
          content: { value: '#FFFFFF' }, // Blanco para texto sobre error
        },
      },
      radii: {
        box: { value: '0.5rem' }, // Redondeado para cajas
        field: { value: '1rem' }, // Redondeado para campos
        selector: { value: '2rem' }, // Redondeado para selectores
      },
      borders: {
        field: { value: '1px solid' }, // Borde para campos
        box: { value: '2px solid' }, // Borde para cajas
      },
    },
  },
});
