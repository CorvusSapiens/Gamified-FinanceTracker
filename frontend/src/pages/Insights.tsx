import { Flex, Box } from "@chakra-ui/react";
import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import HomeMainpage from "@/components/homeMainpage/homeMainpage";
import HomeSubpage from "@/components/homeSubpage/HomeSubpage";


const Insights = () => (
  <Flex minH="100vh">
        <HomeMainpage>
    <Box w="50%" bg="gray.100" p={8}>
            <DateSelector />
            <SpendTrend />
            <SpendingPieChart />
    </Box>
        </HomeMainpage>
    <HomeSubpage>

    </HomeSubpage>


  </Flex>
);

export default Insights;