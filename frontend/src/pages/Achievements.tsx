import { Stack, Flex, Spinner, Text, Box, Image } from "@chakra-ui/react";

// import AppLayout from "../components/pageLayout";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import Store from "@/components/store/Store";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { userAPI } from "@/service/api";
import { useEffect, useState, useLayoutEffect, useRef } from "react";
import CatBG from "@/assets/shops/cat_bg.svg";
import showAchievementToast from "@/components/achievement/achivementToast";

interface Achievement {
  id: number;
  name: string;
  description: string;
}



const Achievements = () => {
  const rightRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgHeight, setImgHeight] = useState<number>(0);
  const [imgWidth, setImgWidth] = useState<number>(0);
  const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAchievements = localStorage.getItem("pendingAchievements");
    if (storedAchievements) {
      const achievements = JSON.parse(storedAchievements);
      achievements.forEach((achievement: any, index: number) => {
        setTimeout(() => {
          showAchievementToast(achievement);
        }, index * 1000);
      });
      localStorage.removeItem("pendingAchievements");
    }
  }, []);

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
    <Stack spaceY={4} pb={6} overflow={"scroll"} scrollbar={"hidden"}>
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

    useLayoutEffect(() => {
        const updateHeight = () => {
            if (imgRef.current) {
                setImgHeight(imgRef.current.getBoundingClientRect().height)
            }
        }
        updateHeight()

        window.addEventListener("resize", updateHeight)
        return () => window.removeEventListener("resize", updateHeight)
    }, [])

    useLayoutEffect(() => {
        const updateWidth = () => {
            if (imgRef.current) {
                setImgWidth(imgRef.current.getBoundingClientRect().width)
            }
        }
        updateWidth()

        window.addEventListener("resize", updateWidth)
        return () => window.removeEventListener("resize", updateWidth)
    }, [])

    const RightNode = (
        <Box position="relative" ref={rightRef}>
            <Image
            ref={imgRef}
            src={CatBG}
            alt="Background"
            position="absolute"
            top={0}
            left={0}
            w="full"
            objectFit="cover"
            onLoad={() => {
                if (imgRef.current) {
                    setImgHeight(imgRef.current.getBoundingClientRect().height)
                    setImgWidth(imgRef.current.getBoundingClientRect().width)
            }}}
            />
            <Stack spaceY={4} zIndex={1}>
            <Store 
                imgHeight={imgHeight}
                imgWidth={imgWidth} 
                />
            </Stack>
        </Box>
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