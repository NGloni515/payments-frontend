import { Box, type BoxProps } from '@chakra-ui/react';
import { forwardRef } from 'react';

import type { JSX } from 'react';

export interface CardProps extends BoxProps {
  children: JSX.Element | JSX.Element[];
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, ...props }, ref): JSX.Element => {
    return (
      <Box
        ref={ref}
        bg="brandBase.100"
        borderRadius="lg"
        borderWidth="1px"
        borderColor="brandBase.200"
        shadow="lg"
        p={6}
        {...props}
      >
        {children}
      </Box>
    );
  }
);

Card.displayName = 'Card';

export default Card;
