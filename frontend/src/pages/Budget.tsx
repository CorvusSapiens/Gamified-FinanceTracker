import { Flex, Box } from "@chakra-ui/react";
import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import HomeSubpage from "@/components/homeSubpage/HomeSubpage";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import HomeMainpage from "@/components/homeMainpage/homeMainpage";

import DateSelector from "@/components/dateSelector/dateSelector";


const Budget = () => (
  <Flex minH="100vh">
    <HomeMainpage>
    {/* Center Area - 40% width */}
    <Box w="50%" bg="gray.100" p={8}>
        <Flex direction="column" gap={8}>
            <DateSelector />
            <OverviewCard />
            <BudgetCard />
        </Flex>
    </Box>
      </HomeMainpage>
    <Box w="50%" bg="gray.50" p={8}>
      {/* Right Area - 60% width */}
          <HomeSubpage 
    top={ <SpendingTrend />} 
    bottom={
      <Box
        bg="gray.50"
        p={4}
        rounded="xl"
        shadow="sm"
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

    }>
       
    </HomeSubpage>
    </Box>
    

  </Flex>
);

export default Budget;