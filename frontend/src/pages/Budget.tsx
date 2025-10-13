import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import BarChartCard from "@/components/barChartCard";

const Budget = () => {
  // Mock data for Overview component
  const overviewData = {
    spent: 2000,
    left: 1000,
    monthly: 3000,
    daily: 100,
    percentUsed: 67,
    categories: ["Food", "Delivery", "Gym"],
    note: "Consider reviewing your upcoming expenses and see where you can save.",
    onSave: (newMonthly: number, newDaily: number) => {
      console.log("Budget updated:", { newMonthly, newDaily });
    }
  };

  // Mock data for BudgetCard component
  const budgetItems = [
    { categoryName: "Food", budget: 500, spent: 300 },
    { categoryName: "Delivery", budget: 200, spent: 150 },
    { categoryName: "Gym", budget: 100, spent: 80 },
    { categoryName: "Shopping", budget: 300, spent: 250 },
    { categoryName: "Entertainment", budget: 200, spent: 180 }
  ];

  const handleBudgetSave = (index: number, newBudget: number) => {
    console.log("Category budget updated:", { index, newBudget });
  };

  return (
    <AppLayout 
      middleTitle="Budgets"
      middleSubtitle="Get an overview of your budgets and spending goals here."
      onAddClick={() => alert("Add button clicked!")}
      middle={
        <Stack spaceY={4}>
            <OverviewCard {...overviewData} />
            <BudgetCard items={budgetItems} onSave={handleBudgetSave} />
        </Stack>
      }
      right={
        <Stack spaceY={4}>
          <BarChartCard color="grey"/>
          <SpendingTrend color="grey"/>
          <SpendingPieChart color="grey"/>
        </Stack>
      }
    />
  )
};

export default Budget;