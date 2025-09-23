import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import TransactionTable from "@/components/transactionLog/transactionLog";


const Insights = () => {
  return (
    <AppLayout 
      middleTitle="Insghts"
      middleSubtitle="Get a summary of your overall financial activities here."
      middle={
        <Stack spaceY={4}>
            <DateSelector />
            <SpendTrend />
            <SpendingPieChart />
            <SpendingCategory />
        </Stack>
      }
      right={
        <Stack spaceY={4}>
            <TransactionTable></TransactionTable>
        </Stack>
      }
    />
  )
};

export default Insights;