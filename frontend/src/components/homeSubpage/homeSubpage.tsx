import { Flex, Box } from "@chakra-ui/react";

const HomeSubpage = () => (
  <Flex direction="column" minH="100vh" overflow="auto">
    {/* Top Area */}
    <Box flex="1" bg="gray.100" p={8}>
      Top Area
    </Box>
    {/* Bottom Area */}
    <Box flex="1" bg="white" p={8}>
      Bottom Area
    </Box>
  </Flex>
);

export default HomeSubpage;