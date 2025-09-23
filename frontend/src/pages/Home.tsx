import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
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

const Home = () => {
  return (
    <AppLayout 
      middleTitle="Week Expense"
      middleSubtitle="Get summary of your weekly online transactions here."
      middle={
        <Stack spaceY={4}>
          <BarChartCard report={mockReport} />
          <TransactionTable items={ITEMS} showNote />
        </Stack>
      }
      right={
        <Stack spaceY={4}>
        <SpendingTrend />
        <SpendingPieChart />
        <SpendingCategory />
        </Stack>
      }
    />
  );
};

export default Home;