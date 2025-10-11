import {
  Box,
  Button,
  Container,
  Stack,
  Heading,
  Text,
  HStack,
  Separator,
} from '@chakra-ui/react';
import { Link } from 'react-router';

import { toaster } from '../shared/components/ui/toaster';
import { Welcome } from '../welcome/welcome';

import type { Route } from './+types/home';
import type { JSX } from 'react';

export function meta(_args: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'Payments Frontend - Corporate Theme Demo' },
    {
      name: 'description',
      content: 'Demo del tema Corporate de DaisyUI adaptado para Chakra UI v3',
    },
  ];
}

export default function Home(): JSX.Element {
  return (
    <Stack gap={8}>
      <Welcome />
      <Container maxW="container.md" textAlign="center">
        <Box p={6} bg="base.100" borderRadius="box" borderWidth="1px">
          <Stack gap={4}>
            <Heading as="h2" size="lg" color="primary.500">
              🎨 Demo del Tema Corporate
            </Heading>
            <Text color="base.content">
              Explora la implementación del tema &ldquo;Corporate&rdquo; de
              DaisyUI adaptado para Chakra UI v3. Ve todos los colores,
              componentes y configuraciones en acción.
            </Text>
            <Link to="/theme">
              <Button colorScheme="primary" size="lg">
                Ver Demo del Tema
              </Button>
            </Link>
          </Stack>
        </Box>

        <Separator my={8} />

        <Box p={6} bg="base.100" borderRadius="box" borderWidth="1px">
          <Stack gap={4}>
            <Heading as="h3" size="md" color="primary.500">
              🔔 Sistema de Notificaciones (Toast)
            </Heading>
            <Text color="base.content" fontSize="sm">
              Prueba los diferentes tipos de notificaciones toast
            </Text>

            <Stack gap={3}>
              <HStack justifyContent="center" flexWrap="wrap">
                <Button
                  colorScheme="green"
                  onClick={() =>
                    toaster.success({
                      title: '¡Éxito!',
                      description: 'La operación se completó correctamente',
                    })
                  }
                >
                  Success
                </Button>

                <Button
                  colorScheme="red"
                  onClick={() =>
                    toaster.error({
                      title: 'Error',
                      description: 'Ocurrió un error al procesar la solicitud',
                    })
                  }
                >
                  Error
                </Button>

                <Button
                  colorScheme="yellow"
                  onClick={() =>
                    toaster.warning({
                      title: 'Advertencia',
                      description: 'Ten cuidado con esta acción',
                    })
                  }
                >
                  Warning
                </Button>

                <Button
                  colorScheme="blue"
                  onClick={() =>
                    toaster.info({
                      title: 'Información',
                      description: 'Aquí hay información útil para ti',
                    })
                  }
                >
                  Info
                </Button>
              </HStack>

              <HStack justifyContent="center" flexWrap="wrap">
                <Button
                  variant="outline"
                  onClick={() =>
                    toaster.create({
                      description: 'Procesando tu solicitud...',
                      type: 'loading',
                    })
                  }
                >
                  Loading
                </Button>

                <Button
                  variant="outline"
                  onClick={() =>
                    toaster.success({
                      title: 'Pago completado',
                      description: 'Tu pago fue procesado exitosamente',
                      closable: true,
                      action: {
                        label: 'Ver detalles',
                        onClick: () => console.log('Ver detalles del pago'),
                      },
                    })
                  }
                >
                  Con Acción
                </Button>

                <Button
                  variant="outline"
                  colorScheme="red"
                  onClick={() => toaster.dismiss()}
                >
                  Cerrar Todos
                </Button>
              </HStack>

              <Text fontSize="xs" color="base.content/70" mt={2}>
                Los toasts aparecen en la esquina inferior derecha
              </Text>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Stack>
  );
}
