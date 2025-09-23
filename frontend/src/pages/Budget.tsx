import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";
import BarChartCard from "@/components/barChartCard";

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

const Budget = () => {
  return (
    <AppLayout 
      middleTitle="Budgets"
      middleSubtitle="Get an overview of your budgets and spending goals here."
      onAddClick={() => alert("Add button clicked!")}
      middle={
        <Stack spaceY={4}>
            <DateSelector />
            <OverviewCard />
            <BudgetCard />
        </Stack>
      }
      right={
        <Stack spaceY={4}>
          <BarChartCard report={mockReport} />
          <SpendingTrend />
          <SpendingPieChart />
          <SpendingCategory />
        </Stack>
      }
    />
  )
};

export default Budget;