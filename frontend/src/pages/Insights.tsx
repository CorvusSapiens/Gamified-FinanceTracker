import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import { userAPI } from "@/service/api";
import { useEffect, useState } from "react";



const Insights = () => {
    const begin = formatLocalDate(new Date(2025, 9, 1));
    const end   = formatLocalDate(new Date(2025, 9, 30));
    const [items, setItems] = useState<Transaction[]>([]);
  
    useEffect(() => {
      async function getTransactionLogList() {
        const data = await userAPI.getTransactionLog(begin, end);
        setItems(toUiTransactions(data));
      }
      getTransactionLogList();
    }, [begin, end]);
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
            <TransactionTable items={items} color="grey"/>
        </Stack>
      }
    />
  )
};

export default Insights;