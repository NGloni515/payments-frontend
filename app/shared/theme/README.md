# Corporate Theme - Chakra UI v3

Este directorio contiene la implementación del tema "Corporate" de DaisyUI para Chakra UI v3.

## Estructura

- `corporateTheme.ts` - Definición completa del tema con colores hexadecimales
- `index.ts` - Configuración del sistema de tema para Chakra UI v3
- `README.md` - Esta documentación

## Paleta de Colores

Los siguientes colores están definidos en el tema:

### Colores Principales

- **Primary**: `#3B82F6` (Azul principal)
- **Secondary**: `#64748B` (Gris azulado)
- **Accent**: `#14B8A6` (Verde azulado/teal)

### Colores Base

- **Base 100**: `#FFFFFF` (Blanco puro)
- **Base 200**: `#EDEDED` (Gris muy claro)
- **Base 300**: `#DBDBDB` (Gris claro)
- **Base Content**: `#393939` (Gris oscuro para texto)

### Colores de Estado

- **Info**: `#0EA5E9` (Azul información)
- **Success**: `#22C55E` (Verde éxito)
- **Warning**: `#F59E0B` (Amarillo advertencia)
- **Error**: `#EF4444` (Rojo error)

## Configuración de Bordes y Radios

Basado en el tema original de DaisyUI:

- **Radio Selector**: 2rem
- **Radio Field**: 1rem
- **Radio Box**: 0.5rem
- **Border**: 2px

## Uso

### 1. Importar el tema

```typescript
import { corporateSystem } from './shared/theme';
```

### 2. Configurar el ChakraProvider

```typescript
import { ChakraProvider } from '@chakra-ui/react';
import { corporateSystem } from './shared/theme';

function App() {
  return (
    <ChakraProvider value={corporateSystem}>
      {/* Tu aplicación */}
    </ChakraProvider>
  );
}
```

### 3. Usar los colores en componentes

```typescript
import { Box, Button, Text } from '@chakra-ui/react';

function MyComponent() {
  return (
    <Box bg="primary.50" p={4} borderRadius="field">
      <Text color="primary.900">Texto con color primario</Text>
      <Button colorScheme="primary">Botón primario</Button>
    </Box>
  );
}
```

## Demo

Visita `/theme` en tu aplicación para ver una demostración completa del tema con todos los colores y componentes.

## Personalización

Puedes extender el tema modificando `corporateTheme.ts`:

```typescript
export const corporateTheme = {
  colors: {
    // Agregar nuevos colores aquí
    custom: {
      500: '#FF6B6B',
      content: '#FFFFFF',
    },
  },
  // Otras configuraciones...
};
```
