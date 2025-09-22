import { Flex, Box, Text } from "@chakra-ui/react";
import HomeSubpage from "../components/homeSubpage/HomeSubpage";
import HomeMainpage from "../components/homeMainpage/homeMainpage";
import TransactionTable, { type Transaction } from "@/components/transactionLog/transactionLog";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import BarChartCard from "@/components/barChartCard";
const ITEMS: Transaction[] = [
  { id: 1, type: "Grocery",  note: "Should not spend ...", date: "13 Dec 2020", amount: 75.67 },
  { id: 2, type: "Delivery", note: "Spent too much",      date: "14 Dec 2020", amount: 250 },
  { id: 3, type: "Food",     note: "Delicious",           date: "07 Dec 2020", amount: 19.5 },
  { id: 4, type: "Gym",                                     date: "06 Dec 2020", amount: 5.5 },
  { id: 5, type: "Pet",     note: "Poor thing",           date: "31 Nov 2020", amount: 430 },
];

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

const Home = () => (
  <Flex minH="100vh">
    <HomeMainpage>
      
      <Box w="100%" bg="gray.50" p={8}>
      <Text fontSize="3xl" fontWeight="bold" color="black" >Dashboard </Text>

      <BarChartCard report={mockReport} />
      <TransactionTable items={ITEMS} showNote />
    </Box>
    </HomeMainpage>
    
    <HomeSubpage 
    top={<SpendingTrend />} 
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
     

  </Flex>
);

export default Home;