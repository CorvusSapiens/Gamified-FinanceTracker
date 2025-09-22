import { Flex, Box } from "@chakra-ui/react";
import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import HomeSubpage from "@/components/homeSubpage/HomeSubpage";
import SpendTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import HomeMainpage from "@/components/homeMainpage/homeMainpage";
import BarChartCard from "@/components/barChartCard";

const mockReport = {
  reportDate: "2025-08-30",
  weeklyFloat: -0.2,
  dailyBudget: 100,
  daily: [
    { date: "2025-08-25", day: "Mon", spent: 60, ratio: 0.6 },
    { date: "2025-08-26", day: "Tue", spent: 120, ratio: 1.2 },
    { date: "2025-08-27", day: "Wed", spent: 70, ratio: 0.7 },
    { date: "2025-08-28", day: "Thu", spent: 95, ratio: 0.95 },
    { date: "2025-08-29", day: "Fri", spent: 80, ratio: 0.8 },
    { date: "2025-08-30", day: "Sat", spent: 110, ratio: 1.1 },
    { date: "2025-08-24", day: "Sun", spent: 90, ratio: 0.9 },
  ],
};

const Budget = () => (
  <Flex minH="100vh">
    <HomeMainpage
      title="Budgets"
      subtitle="Get a summary of your overall financial activities here."
      dateSelect
    > 
      <Box
        bg="white"
        p={4}
        rounded="xl"
        w="100%"
        maxH="250px"
        marginBottom={8}
      >
        <OverviewCard />
      </Box>
      <BudgetCard />
    </HomeMainpage>
    <HomeSubpage>
      <Box bg="gray.50" boxShadow="none" borderRadius="2xl" p={2} marginBottom={6} >
        <BarChartCard report={mockReport} />
      </Box>
       <Box
        bg="gray.50"
        p={4}
        rounded="xl"
        border="1px solid"
        w="100%"
        maxH="250px"
        borderColor="gray.100"
        marginBottom={8}
      >
        <SpendTrend />
      </Box>
      <Box
        bg="gray.50"
        p={4}
        rounded="xl"
        border="1px solid"
        maxW="600px"
        w="100%"
        borderColor="gray.100"
        display="flex"
        flexDirection="column"
      >
        <SpendingPieChart />
        <SpendingCategory />
      </Box>
    </HomeSubpage>
  </Flex>
);

export default Budget;