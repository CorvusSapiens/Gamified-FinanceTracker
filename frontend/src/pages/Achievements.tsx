import { Stack, Flex} from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import Store from "@/components/store/Store";

const Achievements = () => {
    return (
        <AppLayout 
        middleTitle="Achievements"
        middleSubtitle="Get an overview of your achievements and rewards here."
        middle={
            <Stack spaceY={4}>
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
            </Stack>
        }
        right={
            <Stack spaceY={4} pt={3}>
                <Store />
            </Stack>
        }
        />
    );
};

export default Achievements;