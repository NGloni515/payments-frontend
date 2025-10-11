import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Box, Button, Container, Stack, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Payments Frontend - Corporate Theme Demo" },
    { name: "description", content: "Demo del tema Corporate de DaisyUI adaptado para Chakra UI v3" },
  ];
}

export default function Home() {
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
              Explora la implementación del tema "Corporate" de DaisyUI adaptado para Chakra UI v3.
              Ve todos los colores, componentes y configuraciones en acción.
            </Text>
            <Link to="/theme">
              <Button colorScheme="primary" size="lg">
                Ver Demo del Tema
              </Button>
            </Link>
          </Stack>
        </Box>
      </Container>
    </Stack>
  );
}
