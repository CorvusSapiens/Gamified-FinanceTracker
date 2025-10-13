import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import { userAPI } from "@/service/api";
import { useEffect, useState, useCallback } from "react";



const Insights = () => {
    const [items, setItems] = useState<Transaction[]>([]);
    const [range, setRange] = useState<{ begin: Date; end: Date }>()
    const onRangeChange = useCallback(async (r: { begin: Date; end: Date }) => {
      setRange(r);
    }, []);
  
    useEffect(() => {
      async function getTransactionLogList() {
        if (!range) return;
        const begin = range.begin;
        const end = range.end;
        const data = await userAPI.getTransactionLog(formatLocalDate(begin), formatLocalDate(end));
        setItems(toUiTransactions(data));
      }
      getTransactionLogList();
    }, [range]);
  return (
    <AppLayout 
      middleTitle="Insights"
      middleSubtitle="Get a summary of your overall financial activities here."
      middle={
        <Stack spaceY={4}>
            <DateSelector onChange={onRangeChange}/>
            <SpendTrend />
            <SpendingPieChart 
              startDate={range?.begin} 
              endDate={range?.end} 
            />       
             </Stack>
      }
      right={
        <Stack spaceY={4}>
            <TransactionTable items={items} color="grey" showNote={false}/>
        </Stack>
      }
    />
  )
};

export default Insights;