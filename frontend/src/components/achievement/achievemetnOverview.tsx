import { Card, Box, Flex, Text, Progress } from "@chakra-ui/react";
import React from 'react';

const stats = {
  level: 3,
  currentXP: 300,
  nextLevelXP: 600,
};

const AchievementOverview: React.FC = () => {
  const { level, currentXP, nextLevelXP } = stats;
  const pct = (currentXP / nextLevelXP) * 100;
  const remaining = nextLevelXP - currentXP;

  return (
    <Card.Root size="sm" borderRadius="xl" boxShadow="md"  bg="white" p={4}>
      <Card.Header>
            <Text fontSize="1xl" fontWeight="bold" color="black">👑 Level {level}</Text>
            <Text fontSize="sm" color="gray.500"> {remaining} XP to next level </Text>
        </Card.Header>

      <Card.Body>
        <Box textAlign="right">
        <Text textAlign="right" fontSize="lg" 
        fontWeight="bold">{currentXP} / {nextLevelXP} XP</Text>
        <Progress.Root
        value={pct}
        size="xl"
        borderRadius="xl"
        colorScheme='orange'
        aria-label={'Progress to next level'}
        >
        <Progress.Track 
        bg='white'
        height={'30px'}
        borderRadius="xl"

        >
        <Progress.Range
        bg ='yellow.400'
        height={'30px'}
        borderRadius="xl"
            />
        </Progress.Track>
        </Progress.Root>
        
        </Box>
      </Card.Body>
    </Card.Root>
  );
}

export default AchievementOverview;
