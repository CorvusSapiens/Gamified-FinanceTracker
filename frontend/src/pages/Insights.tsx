import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import TransactionTable, { toUiTransactions } from "@/components/transactionLog/transactionLog";
import { userAPI } from "@/service/api";

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
const begin = formatLocalDate(new Date(2025, 8, 1));
const end   = formatLocalDate(new Date(2025, 8, 30));
const data = await userAPI.getTransactionLog(begin, end);
const ITEMs = toUiTransactions(data);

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
        </Stack>
      }
      right={
        <Stack spaceY={4}>
            <TransactionTable items={ITEMs} color="grey"/>
        </Stack>
      }
    />
  )
};

export default Insights;