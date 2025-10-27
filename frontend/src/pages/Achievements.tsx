import { Stack, Flex, Spinner, Text } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import Store from "@/components/store/Store";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useEffect, useState} from "react";
import { userAPI } from "@/service/api";


interface Achievement {
  id: number;
  name: string;
  description: string;
}

const Achievements = () => {
    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAchievements = async () => {
        try {
            const data = await userAPI.getUnlockedAchievements();
            setAchievements(data);
        } catch (error) {
            console.error("Failed to fetch achievements:", error);
        } finally {
            setLoading(false);
        }
        };

    fetchAchievements();
  }, []);
    const MiddleNode = (
    <Stack spaceY={4} pb={6} overflow={"scroll"}>
      <AchievementOverview />

      {loading ? (
        <Flex justify="center" align="center" h="200px">
          <Spinner size="lg" />
        </Flex>
      ) : achievements.length > 0 ? (
        <Flex gap={6} wrap={"wrap"} mt={6}>
          {achievements.map((a) => (
            <AchievementCard
              key={a.id}
              title={a.name}
              description={a.description}
            />
          ))}
        </Flex>
      ) : (
        <Text color="gray.500" mt={4} textAlign="center">
          You haven’t unlocked any achievements yet. Start logging transactions to earn rewards!
        </Text>
      )}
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