import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import SpendingCategory from "@/components/spendingPieChart/spendingCategory";

import DateSelector from "@/components/dateSelector/dateSelector";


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
          <SpendingTrend />
          <SpendingPieChart />
          <SpendingCategory />
        </Stack>
      }
    />
  )
};

export default Budget;