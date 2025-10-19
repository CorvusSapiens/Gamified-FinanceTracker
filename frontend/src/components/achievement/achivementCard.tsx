import { Box, Card } from '@chakra-ui/react';

import React from 'react';

type AchievementCardProps = {
  icon: React.ReactNode;
  title: string;
  description?: string;
};

const AchievementCard: React.FC<AchievementCardProps> = ({ icon, title, description }) => (
  <Card.Root flexDirection="row" 
  size="sm" 
  // borderRadius="xl" 
  // boxShadow="md"  
  bg="white" 
  p={4}
  width="100%"
  >
  <Box objectFit="cover" >
    {icon}
  </Box>
    <Box>
      <Card.Body>
        <Card.Title mb="2">{title}</Card.Title>
        <Card.Description>
          {description}
        </Card.Description>
      </Card.Body>
      <Card.Footer>
      </Card.Footer>
    </Box>
  </Card.Root>
);

export default AchievementCard;