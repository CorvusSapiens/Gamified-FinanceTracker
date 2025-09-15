import { Flex, Box } from "@chakra-ui/react";
import HomeSubpage from "../components/HomeSubpage/homeSubpage";

const Home = () => (
  <Flex minH="100vh">
    {/* Left Sidebar - 20% width */}
    <Box w="20%" bg="gray.100" p={4}>
      Left Sidebar
    </Box>
    {/* Center Area - 40% width */}
    <Box w="50%" bg="white" p={8}>
      Center Area
    </Box>
    {/* Right Sidebar - 30% width */}
    <Box w="30%" bg="gray.100" p={0}>
      <HomeSubpage />
    </Box>
  </Flex>
);

export default Home;