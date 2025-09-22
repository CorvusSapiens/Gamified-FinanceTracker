import { Flex, Box } from "@chakra-ui/react";
import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";


const Insights = () => (
  <Flex minH="100vh">
    <Box w="50%" bg="gray.100" p={8}>
        <DateSelector />
        <Flex direction="column" gap={8}>
            <Box  pt={8}>
                <Box h={250} mb={8}>
                    <SpendTrend/>
                </Box>
                <Box
                    bg="gray.50"
                    p={4}
                    rounded="xl"
                    border="1px solid"
                    maxW="600px"
                    w="100%"
                    h="100%"
                    borderColor="gray.100"
                    display="flex"
                    flexDirection="column"
                >
                    <SpendingPieChart />
                    <SpendingCategory />
                </Box>
            </Box>
        </Flex>
    </Box>
  </Flex>
);

export default Insights;