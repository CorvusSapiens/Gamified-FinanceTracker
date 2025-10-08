import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import BarChartCard from "@/components/barChartCard";
import { userAPI } from "@/service/api";
import { createContext, useEffect, useState } from "react";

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
            <BarChartCard report={mockReport} />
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
