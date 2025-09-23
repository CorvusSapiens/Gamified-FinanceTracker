import {
    Flex, 
    Box, 
    Heading, 
    Text, 
    IconButton, 
    CloseButton,
    Portal,
    Drawer,
} from "@chakra-ui/react"
import { IoMdAddCircle } from "react-icons/io";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { IoMenu } from "react-icons/io5";
import SideBar from "../sidebar/sidebar";
import { useIsMobile } from "@/hook/useIsMobile"
import "./style.css";

interface AppLayoutProps {
    middle: React.ReactNode;
    right: React.ReactNode;
    middleTitle?: string;   
    middleSubtitle?: string;
    onAddClick?: () => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({ 
    middle, 
    right,
    middleTitle,
    middleSubtitle,
    onAddClick, 
}) => {
    const isMobile = useIsMobile(768);

    if (isMobile) {
        return (
            <Flex direction="column" minH="100vh">
                {/* Toolbar */}
                <Flex 
                    p={2} 
                    justify="flex-start"
                    align="center" 
                    shadow="none"
                >
                    {/* Sidebar Button */}
                    <Drawer.Root placement="start">
                        <Drawer.Trigger asChild>
                            <IconButton
                                aria-label="menu" 
                                justifyContent="flex-start"
                                flex="1"
                                variant="ghost"
                                _hover={{ bg: "transparent" }}
                                p={2}
                            >
                                <IoMenu />
                            </IconButton> 
                        </Drawer.Trigger>
                        <Portal>
                            <Drawer.Backdrop />
                            <Drawer.Positioner>
                            <Drawer.Content>
                                <Drawer.Body pt="10" spaceY="3">
                                    <SideBar/>
                                </Drawer.Body>
                                <Drawer.CloseTrigger asChild>
                                <CloseButton 
                                    size="sm" 
                                    _hover={{ bg: "transparent" }}
                                />
                                </Drawer.CloseTrigger>
                            </Drawer.Content>
                            </Drawer.Positioner>
                        </Portal>
                    </Drawer.Root>

                    {/* Right Button */}
                    <Drawer.Root size="xl">
                        <Drawer.Trigger asChild>
                        <IconButton 
                            aria-label="right panel"
                            variant="ghost"
                            p={2}
                            _hover={{ bg: "transparent" }}
                        >
                            More Data
                            <RiMenuUnfold3Line 
                                className="transform -scale-x-100"/>
                        </IconButton>
                        </Drawer.Trigger>
                        <Portal>
                            <Drawer.Backdrop />
                            <Drawer.Positioner>
                            <Drawer.Content>
                                <Drawer.Body pt="10" >
                                    {right}
                                </Drawer.Body>
                                <Drawer.Footer>
                                </Drawer.Footer>
                                <Drawer.CloseTrigger asChild>
                                <CloseButton 
                                    size="sm" 
                                    _hover={{ bg: "transparent" }}
                                />
                                </Drawer.CloseTrigger>
                            </Drawer.Content>
                            </Drawer.Positioner>
                        </Portal>
                    </Drawer.Root>
                </Flex>

                {/* Middle */}
                <Box flex="1" bg="#F2F2F2" p={4} overflowY="auto" className="hide-scrollbar">
                {/* Header */}
                <Flex 
                    align="center" 
                    justify="space-between" 
                    position="sticky"
                    top="0" 
                    zIndex={10}
                    pb={4}
                    mb={0}
                >
                    <Box>
                        {middleTitle && (
                            <Heading 
                                mb={1}
                                fontSize="44px"
                                fontFamily='"Abril Fatface", serif'
                                color="var(--text-primary, #404040)"
                            >
                            {middleTitle}
                            </Heading>
                        )}
                        {middleSubtitle && (
                            <Text 
                                ml={1}
                                fontFamily='"Readex Pro", sans-serif'
                                fontSize="16px"
                                fontWeight="400"
                                fontStyle="normal"
                                color="#AEAEAE"
                            >
                            {middleSubtitle}
                            </Text>
                        )}
                    </Box>

                {/* Add button */}
                    {onAddClick && (
                        <IconButton
                            aria-label="add action"
                            variant="ghost"
                            onClick={onAddClick}
                            rounded="full"
                            size="2xl"
                            _hover={{ bg: "transparent" }}
                        >
                            <IoMdAddCircle />
                        </IconButton>  
                    )}
                </Flex>
                {middle}
                </Box>
            </Flex>
        );
    }

    return (
        <Flex minH="100vh">
            {/* Sidebar */}
            <Box 
                flex="0.35" 
                bg="white" 
                p={4} 
                position="
                sticky" 
                top={0} 
                h="100vh"
            >
                <SideBar />
            </Box>

            {/* Middle */}
            <Box 
                flex="1" 
                bg="#F2F2F2" 
                px={6} 
                pt={0}
                h="100vh" 
                overflowY="auto" 
                className="hide-scrollbar"
                >
                    {/* Header */}
                    <Flex 
                        align="center" 
                        justify="space-between" 
                        position="sticky"
                        top="0"
                        bg="#F2F2F2" 
                        zIndex={10}
                        pt={37}
                        pb={4}
                        mb={0}
                    >
                        <Box>
                            {middleTitle && (
                                <Heading 
                                    mb={1}
                                    fontSize="44px"
                                    fontFamily='"Abril Fatface", serif'
                                    color="var(--text-primary, #404040)"
                                >
                                {middleTitle}
                                </Heading>
                            )}
                            {middleSubtitle && (
                                <Text 
                                    ml={1}
                                    fontFamily='"Readex Pro", sans-serif'
                                    fontSize="16px"
                                    fontWeight="400"
                                    fontStyle="normal"
                                    color="#AEAEAE"
                                >
                                {middleSubtitle}
                                </Text>
                            )}
                        </Box>

                    {/* Add button */}
                        {onAddClick && (
                            <IconButton
                                aria-label="add action"
                                variant="ghost"
                                onClick={onAddClick}
                                rounded="full"
                                size="2xl"
                                _hover={{ bg: "transparent" }}
                            >
                                <IoMdAddCircle />
                            </IconButton>  
                        )}
                    </Flex>
                {middle}
            </Box>

            {/* Right */}
            <Box flex="0.77" bg="white" p={6} h="100vh" overflowY="auto" className="hide-scrollbar">
                {right}
            </Box>
        </Flex>
    )
}

export default AppLayout