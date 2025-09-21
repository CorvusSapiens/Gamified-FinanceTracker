import { Flex, Box } from "@chakra-ui/react";
import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";


const Insights = () => (
  <Flex minH="100vh">
    {/* Center Area - 40% width */}
    <Box w="50%" bg="gray.100" p={8}>
        <Flex direction="column" gap={8}>
            <DateSelector />
            <SpendTrend />
            <SpendingPieChart />
        </Flex>
    </Box>
    

  </Flex>
);

export default Insights;