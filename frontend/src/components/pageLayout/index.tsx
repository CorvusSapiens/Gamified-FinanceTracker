import { Flex, Box, Heading, Text, IconButton } from "@chakra-ui/react";
import { IoMdAddCircle } from "react-icons/io";
import SideBar from "../sidebar/sidebar";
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
                bg="gray.50" 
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
                        mb={4}
                        position="sticky"
                        top="0"
                        bg="gray.50" 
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