import {
  Box,
  Button,
  Container,
  Grid,
  Heading,
  Input,
  Stack,
  Text,
  Code,
  Link,
} from '@chakra-ui/react';
import { useState, type JSX } from 'react';

export default function ThemeDemo(): JSX.Element {
  const [inputValue, setInputValue] = useState('');

  return (
    <Container maxW="container.xl" py={8}>
      <Stack gap={8}>
        {/* Header */}
        <Box textAlign="center">
          <Heading as="h1" size="2xl" color="brandPrimary.500" mb={4}>
            Corporate Theme Demo
          </Heading>
          <Text fontSize="lg" color="brandBase.content">
            Demostración del tema &apos;Corporate&apos; de DaisyUI para Chakra
            UI v3
          </Text>
        </Box>

        {/* Navigation */}
        <Box textAlign="center">
          <Link href="/">
            <Button variant="outline" colorScheme="primary">
              ← Volver al Inicio
            </Button>
          </Link>
        </Box>

        {/* Color Palette */}
        <Box>
          <Heading as="h2" size="lg" color="brandPrimary.500" mb={4}>
            Paleta de Colores
          </Heading>
          <Grid templateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={4}>
            {/* Base Colors */}
            <Stack gap={2}>
              <Text fontWeight="bold" color="brandBase.content">
                Base
              </Text>
              <Box
                bg="brandBase.100"
                p={3}
                borderRadius="field"
                borderWidth="1px"
              >
                <Text fontSize="sm" color="brandBase.content">
                  Base 100
                </Text>
              </Box>
              <Box
                bg="brandBase.200"
                p={3}
                borderRadius="field"
                borderWidth="1px"
              >
                <Text fontSize="sm" color="brandBase.content">
                  Base 200
                </Text>
              </Box>
              <Box
                bg="brandBase.300"
                p={3}
                borderRadius="field"
                borderWidth="1px"
              >
                <Text fontSize="sm" color="brandBase.content">
                  Base 300
                </Text>
              </Box>
            </Stack>

            {/* Primary Colors */}
            <Stack gap={2}>
              <Text fontWeight="bold" color="brandPrimary.500">
                Primary
              </Text>
              <Box bg="brandPrimary.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandPrimary.content">
                  Primary 500
                </Text>
              </Box>
            </Stack>

            {/* Secondary Colors */}
            <Stack gap={2}>
              <Text fontWeight="bold" color="brandSecondary.500">
                Secondary
              </Text>
              <Box bg="brandSecondary.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandSecondary.content">
                  Secondary 500
                </Text>
              </Box>
            </Stack>

            {/* Accent Colors */}
            <Stack gap={2}>
              <Text fontWeight="bold" color="brandAccent.500">
                Accent
              </Text>
              <Box bg="brandAccent.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandAccent.content">
                  Accent 500
                </Text>
              </Box>
            </Stack>

            {/* Status Colors */}
            <Stack gap={2}>
              <Text fontWeight="bold">Status Colors</Text>
              <Box bg="brandInfo.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandInfo.content">
                  Info
                </Text>
              </Box>
              <Box bg="brandSuccess.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandSuccess.content">
                  Success
                </Text>
              </Box>
              <Box bg="brandWarning.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandWarning.content">
                  Warning
                </Text>
              </Box>
              <Box bg="brandError.500" p={3} borderRadius="field">
                <Text fontSize="sm" color="brandError.content">
                  Error
                </Text>
              </Box>
            </Stack>
          </Grid>
        </Box>

        {/* Components Demo */}
        <Box>
          <Heading as="h2" size="lg" color="brandPrimary.500" mb={4}>
            Componentes con Tema
          </Heading>
          <Stack gap={6}>
            {/* Buttons */}
            <Box>
              <Text fontWeight="bold" mb={3}>
                Botones
              </Text>
              <Stack direction="row" gap={3} wrap="wrap">
                <Button
                  bg="brandPrimary.500"
                  color="brandPrimary.content"
                  _hover={{ bg: 'brandPrimary.600' }}
                >
                  Primary
                </Button>
                <Button
                  bg="brandSecondary.500"
                  color="brandSecondary.content"
                  _hover={{ bg: 'brandSecondary.600' }}
                >
                  Secondary
                </Button>
                <Button
                  bg="brandAccent.500"
                  color="brandAccent.content"
                  _hover={{ bg: 'brandAccent.600' }}
                >
                  Accent
                </Button>
                <Button
                  variant="outline"
                  borderColor="brandPrimary.500"
                  color="brandPrimary.500"
                >
                  Outline
                </Button>
                <Button variant="ghost" color="brandPrimary.500">
                  Ghost
                </Button>
              </Stack>
            </Box>

            {/* Form Elements */}
            <Box>
              <Text fontWeight="bold" mb={3}>
                Elementos de Formulario
              </Text>
              <Grid
                templateColumns="repeat(auto-fit, minmax(250px, 1fr))"
                gap={4}
              >
                <Stack gap={2}>
                  <Text fontSize="sm">Input Field</Text>
                  <Input
                    placeholder="Escribe algo aquí..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                </Stack>
                <Stack gap={2}>
                  <Text fontSize="sm">Input Disabled</Text>
                  <Input placeholder="Campo deshabilitado" disabled />
                </Stack>
                <Stack gap={2}>
                  <Text fontSize="sm">Input Error</Text>
                  <Input
                    placeholder="Campo con error"
                    _invalid={{ borderColor: 'brandError.500' }}
                  />
                </Stack>
              </Grid>
            </Box>

            {/* Color Examples */}
            <Box>
              <Text fontWeight="bold" mb={3}>
                Ejemplos de Uso de Colores
              </Text>
              <Grid
                templateColumns="repeat(auto-fit, minmax(300px, 1fr))"
                gap={4}
              >
                <Box
                  p={4}
                  bg="brandBase.100"
                  borderRadius="box"
                  borderWidth="1px"
                  borderColor="brandPrimary.500"
                >
                  <Text color="brandPrimary.500" fontWeight="bold">
                    Card Primary
                  </Text>
                  <Text color="brandBase.content" fontSize="sm">
                    Este es un ejemplo de card usando colores primarios del
                    tema.
                  </Text>
                </Box>
                <Box
                  p={4}
                  bg="brandBase.100"
                  borderRadius="box"
                  borderWidth="1px"
                  borderColor="brandAccent.500"
                >
                  <Text color="brandAccent.500" fontWeight="bold">
                    Card Accent
                  </Text>
                  <Text color="brandBase.content" fontSize="sm">
                    Este es un ejemplo de card usando colores de acento del
                    tema.
                  </Text>
                </Box>
                <Box
                  p={4}
                  bg="brandBase.100"
                  borderRadius="box"
                  borderWidth="1px"
                  borderColor="brandSuccess.500"
                >
                  <Text color="brandSuccess.500" fontWeight="bold">
                    Card Success
                  </Text>
                  <Text color="brandBase.content" fontSize="sm">
                    Este es un ejemplo de card usando colores de éxito del tema.
                  </Text>
                </Box>
                <Box
                  p={4}
                  bg="brandBase.100"
                  borderRadius="box"
                  borderWidth="1px"
                  borderColor="brandWarning.500"
                >
                  <Text color="brandWarning.500" fontWeight="bold">
                    Card Warning
                  </Text>
                  <Text color="brandBase.content" fontSize="sm">
                    Este es un ejemplo de card usando colores de advertencia del
                    tema.
                  </Text>
                </Box>
              </Grid>
            </Box>

            {/* Code Example */}
            <Box>
              <Text fontWeight="bold" mb={3}>
                Código de Ejemplo
              </Text>
              <Box bg="brandBase.200" p={4} borderRadius="box">
                <Code color="brandPrimary.500">
                  {`// Ejemplo de uso del tema Corporate
                    const theme = defineConfig({
                    theme: {
                        tokens: {
                        colors: {
                            brandPrimary: {
                            500: { value: '#3B82F6' }, // Azul principal
                            content: { value: '#FFFFFF' }
                            },
                            brandSecondary: {
                            500: { value: '#64748B' }, // Gris azulado
                            content: { value: '#FFFFFF' }
                            },
                            brandAccent: {
                            500: { value: '#14B8A6' }, // Verde azulado/teal
                            content: { value: '#FFFFFF' }
                            }
                        }
                        }
                    }
                  });`}
                </Code>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Theme Information */}
        <Box>
          <Heading as="h2" size="lg" color="brandPrimary.500" mb={4}>
            Información del Tema
          </Heading>
          <Stack gap={4}>
            <Box>
              <Text fontWeight="bold" mb={2}>
                Configuración de Bordes y Radios
              </Text>
              <Grid
                templateColumns="repeat(auto-fit, minmax(200px, 1fr))"
                gap={4}
              >
                <Box p={3} bg="brandBase.200" borderRadius="field">
                  <Text fontSize="sm" color="brandBase.content">
                    <strong>Radio Selector:</strong> 2rem
                  </Text>
                </Box>
                <Box p={3} bg="brandBase.200" borderRadius="field">
                  <Text fontSize="sm" color="brandBase.content">
                    <strong>Radio Field:</strong> 1rem
                  </Text>
                </Box>
                <Box p={3} bg="brandBase.200" borderRadius="box">
                  <Text fontSize="sm" color="brandBase.content">
                    <strong>Radio Box:</strong> 0.5rem
                  </Text>
                </Box>
              </Grid>
            </Box>

            <Box>
              <Text fontWeight="bold" mb={2}>
                Colores Base
              </Text>
              <Grid
                templateColumns="repeat(auto-fit, minmax(150px, 1fr))"
                gap={3}
              >
                <Box
                  p={3}
                  bg="brandBase.100"
                  borderRadius="field"
                  borderWidth="1px"
                >
                  <Text fontSize="sm" color="brandBase.content">
                    Base 100: #FFFFFF
                  </Text>
                </Box>
                <Box
                  p={3}
                  bg="brandBase.200"
                  borderRadius="field"
                  borderWidth="1px"
                >
                  <Text fontSize="sm" color="brandBase.content">
                    Base 200: #EDEDED
                  </Text>
                </Box>
                <Box
                  p={3}
                  bg="brandBase.300"
                  borderRadius="field"
                  borderWidth="1px"
                >
                  <Text fontSize="sm" color="brandBase.content">
                    Base 300: #DBDBDB
                  </Text>
                </Box>
              </Grid>
            </Box>
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}
