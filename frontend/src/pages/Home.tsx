import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import BarChartCard from "@/components/barChartCard";
import { userAPI } from "@/service/api";
import { createContext, useEffect, useState } from "react";

interface TransactionsContextType {                                                              
    fetchTransactionList: () => Promise<void>;
}

export const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);

const Home = () => {
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const weekIndexMonStart = (d: Date) => (d.getDay() + 6) % 7; // 0..6, 0=Mon
  const startOfWeekMon = (d: Date) => addDays(startOfDay(d), -weekIndexMonStart(d));
  const begin = formatLocalDate(startOfWeekMon(new Date()));
  const end   = formatLocalDate(addDays(startOfWeekMon(new Date()), 6));
  const [items, setItems] = useState<Transaction[]>([]);

  const fetchTransactionList = async() => {
    const data = await userAPI.getTransactionLog(begin, end);
    setItems(toUiTransactions(data));
  }

  useEffect(() => {
    fetchTransactionList();
  }, []);

  return (
    <TransactionsContext.Provider value={{fetchTransactionList}}>
      <AppLayout 
        middleTitle="Week Expense"
        middleSubtitle="Get summary of your weekly online transactions here."
        middle={
          <Stack spaceY={4}>
            <BarChartCard />
            <TransactionTable items={items} showNote/>
          </Stack>
        }
        right={
          <Stack spaceY={4}>
          <SpendingTrend  color="grey"/>
          <SpendingPieChart color="grey"/>
          </Stack>
        }
      />
    </TransactionsContext.Provider>
  );
};

export default Home;
