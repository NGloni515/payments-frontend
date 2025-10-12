import { Stack } from '@chakra-ui/react';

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
    </Stack>
  );
}
