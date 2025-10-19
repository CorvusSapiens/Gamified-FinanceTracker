import { Stack, Flex} from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import Store from "@/components/store/Store";

const Achievements = () => {
    const { headerHost, middleHost, rightHost } = useOutletContext<LayoutOutletContext>();
    const middleTitle="Achievements"
    const middleSubtitle="Get an overview of your achievements and rewards here."

    const MiddleNode = (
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
    );

    const RightNode = (
        <Stack spaceY={4}>
            <Store />
        </Stack>
    );

    const HeaderNode = (
        <>
        <div>
            <h1 style={{
            marginBottom: 4,
            fontSize: "44px",
            fontFamily: '"Abril Fatface", serif',
            color: "var(--text-primary, #404040)"
            }}>
            {middleTitle}
            </h1>
            <p style={{
            marginLeft: 4,
            fontFamily: '"Readex Pro", sans-serif',
            fontSize: 16,
            fontWeight: 400,
            color: "#AEAEAE"
            }}>
            {middleSubtitle}
            </p>
        </div>
        </>
    );

    return (
        <>
        {headerHost && createPortal(HeaderNode, headerHost)}
        {middleHost && createPortal(MiddleNode, middleHost)}
        {rightHost  && createPortal(RightNode,  rightHost)}
        </>
    );
};

export default Achievements;