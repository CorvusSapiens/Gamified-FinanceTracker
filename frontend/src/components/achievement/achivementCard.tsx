import { Box, Card, Text, HStack, Image } from '@chakra-ui/react';
import React from 'react';
import ribbonIcon from '@/assets/icons/ribbon.png';

type AchievementCardProps = {
  title: string;
  unlockCondition: string;
  timesUnlocked: number;
  isUnlocked: boolean;
};

const AchievementCard: React.FC<AchievementCardProps> = ({ 
  title, 
  unlockCondition, 
  timesUnlocked,
  isUnlocked 
}) => {
  const textColor = isUnlocked ? 'gray.800' : 'gray.400';
  const iconFilter = isUnlocked ? 'none' : 'grayscale(100%)';

  return (
    <Card.Root 
      flexDirection="row" 
      size="sm" 
      bg="white" 
      p={4}
      width="100%"
    >
      <HStack spacing={4} width="100%" align="flex-start">
        <Box flexShrink={0}>
          <Image 
            src={ribbonIcon} 
            alt="Ribbon icon"
            boxSize="62px"
            objectFit="contain"
            filter={iconFilter}
          />
        </Box>
        <Box flex={1}>
          <Card.Body p={0}>
            <Text fontSize="md" fontWeight="bold" color={textColor} mb={1}>
              {title}
            </Text>
            <Text fontSize="sm" color={textColor} mb={1}>
              {unlockCondition}
            </Text>
            <Text fontSize="sm" color={textColor}>
              Unlocked {timesUnlocked} {timesUnlocked === 1 ? 'time' : 'times'}
            </Text>
          </Card.Body>
        </Box>
      </HStack>
    </Card.Root>
  );
};

export default AchievementCard;