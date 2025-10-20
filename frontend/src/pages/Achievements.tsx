import { Stack, Flex} from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import Store from "@/components/store/Store";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useEffect } from "react";

const Achievements = () => {
    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();

    const MiddleNode = (
        <Stack spaceY={4} pb={6} overflow={"scroll"}>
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

    const headerNode = (<HeaderNode middleTitle="Achievements" middleSubtitle="Get an overview of your achievements and rewards here. " />)
    
    useEffect(() => {
        setRightVisible(true);
        setShowSwitchClick?.(false);
    }, [setRightVisible, setShowSwitchClick]);

    return (
        <>
            {headerHost && createPortal(headerNode, headerHost)}
            {middleHost && createPortal(MiddleNode, middleHost)}
            {rightHost  && createPortal(RightNode,  rightHost)}
        </>
    );
};

export default Achievements;