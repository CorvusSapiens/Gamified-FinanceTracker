import { Flex, Box } from "@chakra-ui/react";
import SideBar from "../sidebar/sidebar";
import "./style.css";

interface AppLayoutProps {
    middle: React.ReactNode;
    right: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ middle, right }) => {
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
            <Box flex="1" bg="gray.50" p={6} h="100vh" overflowY="auto" className="hide-scrollbar">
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