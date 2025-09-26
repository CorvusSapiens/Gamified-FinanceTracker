import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import TransactionTable, { type Transaction, toUiTransactions } from "@/components/transactionLog/transactionLog";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import BarChartCard from "@/components/barChartCard";
import { userAPI } from "@/service/api";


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

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const Home = () => {
  
  const begin = formatLocalDate(new Date(2025, 8, 1));
  const end   = formatLocalDate(new Date(2025, 8, 30));
  const data = userAPI.getTransactionLog(begin, end);
  const ITEMs = toUiTransactions(data);

  return (
    <AppLayout 
      middleTitle="Week Expense"
      middleSubtitle="Get summary of your weekly online transactions here."
      middle={
        <Stack spaceY={4}>
          <BarChartCard report={mockReport} />
          <TransactionTable items={ITEMs} showNote/>
        </Stack>
      }
      right={
        <Stack spaceY={4}>
        <SpendingTrend  color="grey"/>
        <SpendingPieChart color="grey"/>
        </Stack>
      }
    />
  );
};

export default Home;
