import { createSystem, defaultConfig } from '@chakra-ui/react';

import { corporateTheme } from './corporateTheme';

// Crear el sistema de tema personalizado para Chakra UI v3
export const corporateSystem = createSystem(defaultConfig, corporateTheme);

// Exportar el tema para uso directo
export { corporateTheme };

// Exportar por defecto el sistema
export default corporateSystem;
