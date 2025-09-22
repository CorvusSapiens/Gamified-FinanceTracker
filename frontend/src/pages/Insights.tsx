import { Flex, Box } from "@chakra-ui/react";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import HomeMainpage from "@/components/homeMainpage/homeMainpage";
import HomeSubpage from "@/components/homeSubpage/HomeSubpage";
import TransactionTable from "@/components/transactionLog/transactionLog";


const Insights = () => (
  <Flex minH="100vh">
    <HomeMainpage
        title="Insights"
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
        <SpendTrend />
      </Box>
      <Box
        bg="white"
        p={4}
        rounded="xl"
        w="100%"
        display="flex"
        flexDirection="column"
      >
        <SpendingPieChart />
        <SpendingCategory />
      </Box>
    </HomeMainpage>

    <HomeSubpage>
        <Box
            bg="gray.50"
            p={4}
            rounded="xl"
            // border="1px solid"
            w="100%"
            h="100%"
            // borderColor="gray.100"
            // marginBottom={8}
        >
            <TransactionTable></TransactionTable>
        </Box>
    </HomeSubpage>
  </Flex>
);

export default Insights;