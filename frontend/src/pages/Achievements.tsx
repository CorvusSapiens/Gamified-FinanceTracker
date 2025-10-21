import { Stack, Flex, Box,Image} from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import AchievementOverview from "@/components/achievement/achievemetnOverview";
import AchievementCard from "@/components/achievement/achivementCard";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import Store from "@/components/store/Store";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useEffect, useState, useLayoutEffect, useRef } from "react";
import CatBG from "@/assets/shops/cat_bg.svg";

const Achievements = () => {
    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();

    const rightRef = useRef<HTMLDivElement | null>(null)
    const imgRef = useRef<HTMLImageElement | null>(null)
    const [imgHeight, setImgHeight] = useState(0)
    const [imgWidth, setImgWidth] = useState(0)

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