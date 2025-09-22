import { Flex, Box, Text } from "@chakra-ui/react";
import HomeSubpage from "../../components/homeSubpage/HomeSubpage";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import HomeMainpage from "../../components/homeMainpage/homeMainpage";

const achievementPage = () => (
  <Flex minH="100vh">
     <HomeMainpage>

    <Box w="100%" bg="gray.50" p={6}>
      <Text fontSize="3xl" fontWeight="bold" color="black">Achievements</Text>
        <AchievementOverview />
      
      <Flex gap={6} wrap={"wrap"} mt={6}>
      <AchievementCard
        icon={<>📖</>}
        title="Beginner"
        description="Log first 3 transactions"
      />
      <AchievementCard
        icon={<>📅</>}
        title=" 3 Days Streak"
        description="Log transactions for 3 days in a row"
      />
      <AchievementCard
        icon={<>🐦</>}
        title="Early Bird"
        description="Log transactions between 6 AM and 9 AM"
      />
      </Flex>
    </Box>
    </HomeMainpage>

    <HomeSubpage
      top={<></>}
      bottom={<></>}>
       
    </HomeSubpage>

  </Flex>
);

export default achievementPage;