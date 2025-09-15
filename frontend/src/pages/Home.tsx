import { Flex, Box } from "@chakra-ui/react";
// import HomeSubpage from "../components/homeSubpage/homeSubpage";
import TransactionTable, { type Transaction } from "@/components/transactionLog/transactionLog";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
const ITEMS: Transaction[] = [
  { id: 1, type: "Grocery",  note: "Should not spend ...", date: "13 Dec 2020", amount: 75.67 },
  { id: 2, type: "Delivery", note: "Spent too much",      date: "14 Dec 2020", amount: 250 },
  { id: 3, type: "Food",     note: "Delicious",           date: "07 Dec 2020", amount: 19.5 },
  { id: 4, type: "Gym",                                     date: "06 Dec 2020", amount: 5.5 },
  { id: 5, type: "Pet",     note: "Poor thing",           date: "31 Nov 2020", amount: 430 },
];

const Home = () => (
  <Flex minH="100vh">
    {/* Left Sidebar - 20% width */}
    <Box w="20%" bg="gray.100" p={4}>
      Left Sidebar
    </Box>
    {/* Center Area - 40% width */}
    <Box w="50%" bg="white" p={8}>
      <TransactionTable items={ITEMS} showNote />
    </Box>
    {/* Right Sidebar - 30% width */}
    <Box w="30%" bg="gray.100" p={0}>
        {/* <HomeSubpage /> */}
        <Box h= "280px" mx="auto">
            <SpendingTrend />
        </Box>
    </Box>

  </Flex>
);

export default Home;