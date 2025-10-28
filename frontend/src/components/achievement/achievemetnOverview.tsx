import { Card, CardHeader, CardBody, Box, Text, Progress } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { userAPI } from "@/service/api";

interface AchievementOverviewData {
  totalAchievements: number;
  completedAchievements: number;
}

const AchievementOverview: React.FC = () => {
  const [data, setData] = useState<AchievementOverviewData>({
    totalAchievements: 0,
    completedAchievements: 0,
  });

  useEffect(() => {
    async function fetchAchievements() {
      try {
        const allAchievements = await userAPI.getAllAchievements();
        const unlocked = await userAPI.getUnlockedAchievements();
        const completedCount = unlocked.length;
        const totalCount = allAchievements.length;

        setData({ totalAchievements: totalCount, completedAchievements: completedCount });
      } catch (error) {
        console.error("Failed to fetch achievements:", error);
      }
    }

    fetchAchievements();
  }, []);

  const {  completedAchievements, totalAchievements } = data;
  const pct = totalAchievements ? (completedAchievements / totalAchievements) * 100 : 0;
  const remaining = totalAchievements - completedAchievements;

  return (
    <Card.Root size="sm" bg="white" p={4}>
      <Card.Header>
        <Text fontSize="lg" fontWeight="bold">
          👑 Achievement Progress 
        </Text>
        <Text fontSize="sm" color="gray.500">
          {remaining} achievements remaining
        </Text>
      </Card.Header>

      <Card.Body>
        <Box textAlign="right">
          <Text fontSize="md" fontWeight="bold">
            {completedAchievements} / {totalAchievements}
          </Text>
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
};

export default AchievementOverview;
